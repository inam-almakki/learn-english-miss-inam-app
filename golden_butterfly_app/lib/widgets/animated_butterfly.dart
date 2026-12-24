import 'dart:math' as math;
import 'package:flutter/material.dart';

/// Realistic butterfly widget with gentle 3D perspective wing-flapping animation.
/// Splits the symmetrical compressed WebP sprite along its vertical center axis.
class AnimatedButterfly extends StatefulWidget {
  final String assetPath;
  final double width;
  final double height;
  final Duration flapDuration;
  final double maxAngle; // radians
  final bool hoverFloat;
  final bool locked;

  const AnimatedButterfly({
    super.key,
    required this.assetPath,
    this.width = 160,
    this.height = 106,
    this.flapDuration = const Duration(milliseconds: 2200),
    this.maxAngle = 0.58,
    this.hoverFloat = true,
    this.locked = false,
  });

  @override
  State<AnimatedButterfly> createState() => _AnimatedButterflyState();
}

class _AnimatedButterflyState extends State<AnimatedButterfly>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: widget.flapDuration,
    )..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final wave = math.sin(_controller.value * math.pi * 2);
        final angle = ((wave + 1) / 2) * widget.maxAngle;
        final floatY = widget.hoverFloat ? math.sin(_controller.value * math.pi * 2) * 5.0 : 0.0;

        Widget content = SizedBox(
          width: widget.width,
          height: widget.height,
          child: Stack(
            alignment: Alignment.center,
            children: [
              // Left wing rotating around center-right edge
              ClipRect(
                clipper: _HalfClipper(isLeft: true),
                child: Transform(
                  alignment: Alignment.center,
                  transform: Matrix4.identity()
                    ..setEntry(3, 2, 0.002)
                    ..rotateY(angle),
                  child: Image.asset(
                    widget.assetPath,
                    width: widget.width,
                    height: widget.height,
                    fit: BoxFit.contain,
                  ),
                ),
              ),
              // Right wing rotating symmetrically
              ClipRect(
                clipper: _HalfClipper(isLeft: false),
                child: Transform(
                  alignment: Alignment.center,
                  transform: Matrix4.identity()
                    ..setEntry(3, 2, 0.002)
                    ..rotateY(-angle),
                  child: Image.asset(
                    widget.assetPath,
                    width: widget.width,
                    height: widget.height,
                    fit: BoxFit.contain,
                  ),
                ),
              ),
            ],
          ),
        );

        if (widget.locked) {
          content = ColorFiltered(
            colorFilter: const ColorFilter.mode(
              Color(0xFF9AA1AE),
              BlendMode.saturation,
            ),
            child: Opacity(opacity: 0.45, child: content),
          );
        }

        return Transform.translate(
          offset: Offset(0, floatY),
          child: content,
        );
      },
    );
  }
}

class _HalfClipper extends CustomClipper<Rect> {
  final bool isLeft;
  _HalfClipper({required this.isLeft});

  @override
  Rect getClip(Size size) {
    final mid = size.width / 2;
    return isLeft
        ? Rect.fromLTWH(0, 0, mid + 0.5, size.height)
        : Rect.fromLTWH(mid - 0.5, 0, mid + 0.5, size.height);
  }

  @override
  bool shouldReclip(covariant _HalfClipper oldClipper) => oldClipper.isLeft != isLeft;
}

/// Shows the cocoon morphing smoothly into the full level butterfly as progress climbs 0→1.
class CocoonMorphWidget extends StatelessWidget {
  final String butterflyAsset;
  final double progress; // 0.0 cocoon -> 1.0 full butterfly
  final bool locked;
  final double size;

  const CocoonMorphWidget({
    super.key,
    required this.butterflyAsset,
    required this.progress,
    this.locked = false,
    this.size = 110,
  });

  @override
  Widget build(BuildContext context) {
    final p = progress.clamp(0.0, 1.0);
    return SizedBox(
      width: size * 1.25,
      height: size,
      child: Stack(
        alignment: Alignment.center,
        children: [
          Opacity(
            opacity: (1.0 - p * 0.85).clamp(0.0, 1.0),
            child: Transform.scale(
              scale: 1.0 - p * 0.25,
              child: ColorFiltered(
                colorFilter: locked
                    ? const ColorFilter.mode(Color(0xFF7D8594), BlendMode.modulate)
                    : const ColorFilter.mode(Colors.transparent, BlendMode.dst),
                child: Image.asset(
                  'assets/images/cocoon_golden.webp',
                  height: size * 0.92,
                  fit: BoxFit.contain,
                ),
              ),
            ),
          ),
          if (!locked && p > 0.08)
            Opacity(
              opacity: p,
              child: Transform.scale(
                scale: 0.45 + p * 0.55,
                child: AnimatedButterfly(
                  assetPath: butterflyAsset,
                  width: size * 1.22,
                  height: size * 0.82,
                  hoverFloat: p >= 0.7,
                ),
              ),
            ),
          if (locked)
            Container(
              padding: const EdgeInsets.all(6),
              decoration: BoxDecoration(
                color: const Color(0xFF141D2E).withOpacity(0.72),
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.lock_rounded, color: Color(0xFFE5C467), size: 18),
            ),
        ],
      ),
    );
  }
}

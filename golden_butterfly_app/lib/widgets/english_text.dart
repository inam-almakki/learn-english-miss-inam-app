import 'package:flutter/material.dart';
import '../services/tts_service.dart';
import '../theme/app_theme.dart';

/// English text, always left-to-right, with a 🔊 listen button.
class EnText extends StatelessWidget {
  final String text;
  final TextStyle? style;
  final bool speakable;
  final bool slow;

  const EnText(
    this.text, {
    super.key,
    this.style,
    this.speakable = true,
    this.slow = false,
  });

  @override
  Widget build(BuildContext context) {
    return Directionality(
      textDirection: TextDirection.ltr,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Text(
              text,
              textAlign: TextAlign.left,
              style: style,
            ),
          ),
          if (speakable)
            IconButton(
              tooltip: 'استمعي 🔊',
              visualDensity: VisualDensity.compact,
              padding: EdgeInsets.zero,
              constraints: const BoxConstraints(minWidth: 36, minHeight: 36),
              icon: const Text('🔊', style: TextStyle(fontSize: 17)),
              onPressed: () => TtsService.instance.speak(text, slow: slow),
            ),
        ],
      ),
    );
  }
}

/// Small 🔊 button on its own, for chips and compact rows.
class SpeakButton extends StatelessWidget {
  final String text;
  final bool slow;
  const SpeakButton(this.text, {super.key, this.slow = false});

  @override
  Widget build(BuildContext context) {
    return IconButton(
      tooltip: 'استمعي 🔊',
      visualDensity: VisualDensity.compact,
      padding: EdgeInsets.zero,
      constraints: const BoxConstraints(minWidth: 32, minHeight: 32),
      icon: const Icon(Icons.volume_up, size: 18, color: AppColors.goldDeep),
      onPressed: () => TtsService.instance.speak(text, slow: slow),
    );
  }
}

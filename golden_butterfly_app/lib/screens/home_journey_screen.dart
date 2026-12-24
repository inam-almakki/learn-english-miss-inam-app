import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/curriculum_data.dart';
import '../providers/app_state.dart';
import '../theme/app_theme.dart';
import '../widgets/animated_butterfly.dart';
import 'level_detail_screen.dart';
import 'placement_test_screen.dart';

class HomeJourneyScreen extends StatelessWidget {
  const HomeJourneyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = context.watch<AppState>();

    return Scaffold(
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(18, 14, 18, 28),
          children: [
            // Header
            Row(
              children: [
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'فراشة إنعام الذهبية',
                        style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.navy),
                      ),
                      Text(
                        'كل درس يفتح أجنحتكِ خطوةً نحو الطلاقة',
                        style: TextStyle(fontSize: 12.5, color: AppColors.inkMuted),
                      ),
                    ],
                  ),
                ),
                _StatPill(icon: Icons.local_fire_department, value: '${state.streakDays} أيام', color: AppColors.warning),
                const SizedBox(width: 8),
                _StatPill(icon: Icons.stars_rounded, value: '${state.xp}', color: AppColors.goldDeep),
              ],
            ),
            const SizedBox(height: 16),

            // Placement shortcut banner
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(22),
                gradient: const LinearGradient(
                  colors: [Color(0xFF1D2A44), AppColors.navy],
                ),
              ),
              child: Row(
                children: [
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'اختبار تحديد المستوى (B1–C2)',
                          style: TextStyle(color: AppColors.goldBright, fontWeight: FontWeight.w700, fontSize: 14.5),
                        ),
                        SizedBox(height: 4),
                        Text(
                          'اكتشفي الفراشة التي تناسب مستواكِ الآن في 3 دقائق.',
                          style: TextStyle(color: Color(0xFFD5DCE8), fontSize: 12.5),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 10),
                  ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                    ),
                    onPressed: () {
                      Navigator.of(context).push(
                        MaterialPageRoute(builder: (_) => const PlacementTestScreen()),
                      );
                    },
                    child: const Text('ابدئي'),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 22),

            const Text(
              'مسار الفراشات الست',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: AppColors.navy),
            ),
            const SizedBox(height: 12),

            ...List.generate(CurriculumData.levels.length, (i) {
              final level = CurriculumData.levels[i];
              final unlocked = state.isLevelUnlocked(i);
              final progress = state.progressFor(i);
              final passed = state.completedLevelTests.contains(i);

              return Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: InkWell(
                  borderRadius: BorderRadius.circular(22),
                  onTap: unlocked
                      ? () {
                          Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (_) => LevelDetailScreen(levelIndex: i),
                            ),
                          );
                        }
                      : () {
                          ScaffoldMessenger.of(context).showSnackBar(
                            SnackBar(
                              content: Text('أكملي اختبار المستوى السابق لفتح شرنقة ${level.nameAr}.'),
                            ),
                          );
                        },
                  child: Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: unlocked ? Colors.white : const Color(0xFFF1EEE8),
                      borderRadius: BorderRadius.circular(22),
                      border: Border.all(
                        color: unlocked ? level.accent.withOpacity(0.45) : AppColors.border,
                        width: 1.3,
                      ),
                    ),
                    child: Row(
                      children: [
                        CocoonMorphWidget(
                          butterflyAsset: level.assetPath,
                          progress: passed ? 1.0 : progress,
                          locked: !unlocked,
                          size: 86,
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
                                    decoration: BoxDecoration(
                                      color: level.accent.withOpacity(0.14),
                                      borderRadius: BorderRadius.circular(12),
                                    ),
                                    child: Text(
                                      level.badge,
                                      style: TextStyle(
                                        color: level.accent,
                                        fontWeight: FontWeight.w800,
                                        fontSize: 11.5,
                                      ),
                                    ),
                                  ),
                                  const SizedBox(width: 8),
                                  Text(
                                    '«${level.mottoAr}»',
                                    style: const TextStyle(color: AppColors.inkMuted, fontSize: 12),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 5),
                              Text(
                                level.nameAr,
                                style: const TextStyle(
                                  fontSize: 17,
                                  fontWeight: FontWeight.w800,
                                  color: AppColors.navy,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                unlocked
                                    ? (passed ? 'انضمت إلى حديقتكِ بنجاح' : 'تفتّح الفراشة: ${(progress * 100).round()}%')
                                    : 'شرنقة مقفلة — بانتظاركِ',
                                style: TextStyle(
                                  fontSize: 12,
                                  color: passed ? AppColors.success : AppColors.inkMuted,
                                  fontWeight: passed ? FontWeight.w700 : FontWeight.normal,
                                ),
                              ),
                              if (unlocked) ...[
                                const SizedBox(height: 8),
                                ClipRRect(
                                  borderRadius: BorderRadius.circular(10),
                                  child: LinearProgressIndicator(
                                    value: passed ? 1.0 : progress,
                                    minHeight: 6,
                                    backgroundColor: AppColors.cream,
                                    valueColor: AlwaysStoppedAnimation(level.accent),
                                  ),
                                ),
                              ],
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              );
            }),
          ],
        ),
      ),
    );
  }
}

class _StatPill extends StatelessWidget {
  final IconData icon;
  final String value;
  final Color color;

  const _StatPill({required this.icon, required this.value, required this.color});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 15, color: color),
          const SizedBox(width: 4),
          Text(value, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
        ],
      ),
    );
  }
}

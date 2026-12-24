import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/curriculum_data.dart';
import '../providers/app_state.dart';
import '../theme/app_theme.dart';
import '../widgets/animated_butterfly.dart';

class GardenScreen extends StatelessWidget {
  const GardenScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = context.watch<AppState>();
    final unlocked = state.gardenButterflies;

    return Scaffold(
      body: Stack(
        fit: StackFit.expand,
        children: [
          Image.asset('assets/images/garden_bg.webp', fit: BoxFit.cover),
          Container(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [
                  AppColors.navy.withOpacity(0.45),
                  Colors.transparent,
                  AppColors.navy.withOpacity(0.72),
                ],
              ),
            ),
          ),
          SafeArea(
            child: Column(
              children: [
                const Padding(
                  padding: EdgeInsets.all(18),
                  child: Column(
                    children: [
                      Text(
                        'حديقة فراشاتي',
                        style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800, color: Color(0xFFFFF7E1)),
                      ),
                      SizedBox(height: 4),
                      Text(
                        'كل فراشة هنا تحكي قصة اجتهادكِ وإنجازكِ',
                        style: TextStyle(color: Color(0xFFF3E4BA), fontSize: 13),
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: unlocked.isEmpty
                      ? Center(
                          child: Container(
                            margin: const EdgeInsets.all(24),
                            padding: const EdgeInsets.all(20),
                            decoration: BoxDecoration(
                              color: AppColors.navy.withOpacity(0.76),
                              borderRadius: BorderRadius.circular(24),
                            ),
                            child: const Column(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                AnimatedButterfly(
                                  assetPath: 'assets/images/b1_golden.webp',
                                  width: 150,
                                  height: 100,
                                ),
                                SizedBox(height: 12),
                                Text(
                                  'أكملي اختبار المستوى الأول B1 لتنطلق أول فراشة ذهبية إلى حديقتكِ!',
                                  textAlign: TextAlign.center,
                                  style: TextStyle(color: Colors.white, height: 1.6),
                                ),
                              ],
                            ),
                          ),
                        )
                      : GridView.builder(
                          padding: const EdgeInsets.all(16),
                          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                            crossAxisCount: 2,
                            crossAxisSpacing: 12,
                            mainAxisSpacing: 12,
                            childAspectRatio: 0.95,
                          ),
                          itemCount: unlocked.length,
                          itemBuilder: (_, i) {
                            final b = unlocked[i];
                            return Container(
                              padding: const EdgeInsets.all(12),
                              decoration: BoxDecoration(
                                color: Colors.white.withOpacity(0.86),
                                borderRadius: BorderRadius.circular(22),
                              ),
                              child: Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  AnimatedButterfly(
                                    assetPath: b.assetPath,
                                    width: 120,
                                    height: 82,
                                    flapDuration: Duration(milliseconds: 1900 + i * 250),
                                  ),
                                  const SizedBox(height: 8),
                                  Text(b.nameAr, style: const TextStyle(fontWeight: FontWeight.w800)),
                                  Text('${b.badge} · ${b.mottoAr}', style: TextStyle(color: b.accent, fontSize: 12)),
                                ],
                              ),
                            );
                          },
                        ),
                ),
                // Rare rewards bar
                Container(
                  margin: const EdgeInsets.all(16),
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: AppColors.navy.withOpacity(0.86),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceAround,
                    children: CurriculumData.rareButterflies.map((rb) {
                      final isOpen = state.isRareUnlocked(rb);
                      return Column(
                        children: [
                          AnimatedButterfly(
                            assetPath: rb.assetPath,
                            width: 78,
                            height: 54,
                            locked: !isOpen,
                          ),
                          const SizedBox(height: 4),
                          Text(
                            rb.nameAr,
                            style: const TextStyle(color: Colors.white, fontSize: 11.5, fontWeight: FontWeight.w700),
                          ),
                          Text(
                            isOpen ? 'مفتوحة' : '${rb.requiredXp} نقطة',
                            style: const TextStyle(color: AppColors.goldBright, fontSize: 10.5),
                          ),
                        ],
                      );
                    }).toList(),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

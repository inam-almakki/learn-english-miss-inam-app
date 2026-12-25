import 'package:flutter/material.dart';
import '../data/curriculum_data.dart';
import '../theme/app_theme.dart';
import '../widgets/animated_butterfly.dart';
import 'main_shell.dart';
import 'placement_test_screen.dart';

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Color(0xFF1A253C),
              AppColors.navy,
              Color(0xFF0E1420),
            ],
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 20),
            child: Column(
              children: [
                const SizedBox(height: 18),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
                  decoration: BoxDecoration(
                    color: AppColors.gold.withOpacity(0.14),
                    borderRadius: BorderRadius.circular(30),
                    border: Border.all(color: AppColors.gold.withOpacity(0.45)),
                  ),
                  child: const Text(
                    'رحلة الطلاقة من B1 إلى C2',
                    style: TextStyle(
                      color: AppColors.goldBright,
                      fontSize: 12.5,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                const Spacer(),
                Stack(
                  alignment: Alignment.center,
                  children: [
                    Container(
                      width: 240,
                      height: 240,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        gradient: RadialGradient(
                          colors: [
                            AppColors.goldBright.withOpacity(0.28),
                            Colors.transparent,
                          ],
                        ),
                      ),
                    ),
                    const AnimatedButterfly(
                      assetPath: 'assets/images/b1_golden.webp',
                      width: 250,
                      height: 165,
                      flapDuration: Duration(milliseconds: 2400),
                    ),
                  ],
                ),
                const SizedBox(height: 20),
                const Text(
                  'تعليم اللغة الإنجليزية',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontSize: 30,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFFFDF3D6),
                    height: 1.25,
                  ),
                ),
                const SizedBox(height: 4),
                const Text(
                  "Golden Butterfly · فراشة إنعام الذهبية",
                  style: TextStyle(
                    fontSize: 15,
                    letterSpacing: 1.2,
                    color: AppColors.goldBright,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: 16),
                const Text(
                  'ابدئي بشرنقة صغيرة، وافتحي أجنحة لغتكِ عبر القصص العالمية، الحوارات الواقعية، والذكاء الاصطناعي — حتى تحلّقي بفراشتكِ الملكية.',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontSize: 14,
                    color: Color(0xFFD5DCE8),
                    height: 1.65,
                  ),
                ),
                const Spacer(),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: () {
                      Navigator.of(context).pushReplacement(
                        MaterialPageRoute(
                          builder: (_) => const PlacementTestScreen(),
                        ),
                      );
                    },
                    child: const Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text('ابدئي باختبار تحديد المستوى'),
                        SizedBox(width: 8),
                        Icon(Icons.auto_awesome, size: 18),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton(
                    style: OutlinedButton.styleFrom(
                      foregroundColor: AppColors.goldBright,
                      side: BorderSide(color: AppColors.goldBright.withOpacity(0.45)),
                      padding: const EdgeInsets.symmetric(vertical: 13),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(18),
                      ),
                    ),
                    onPressed: () {
                      Navigator.of(context).pushReplacement(
                        MaterialPageRoute(builder: (_) => const MainShell()),
                      );
                    },
                    child: const Text('الدخول مباشرة إلى التطبيق'),
                  ),
                ),
                const SizedBox(height: 18),
                const Text(
                  CurriculumData.creatorCredit,
                  style: TextStyle(
                    color: Color(0xFFD8C287),
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

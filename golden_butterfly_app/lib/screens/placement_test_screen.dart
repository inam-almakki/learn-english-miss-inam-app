import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/curriculum_data.dart';
import '../providers/app_state.dart';
import '../theme/app_theme.dart';
import '../widgets/animated_butterfly.dart';
import 'main_shell.dart';

class PlacementTestScreen extends StatefulWidget {
  const PlacementTestScreen({super.key});

  @override
  State<PlacementTestScreen> createState() => _PlacementTestScreenState();
}

class _PlacementTestScreenState extends State<PlacementTestScreen> {
  int _index = 0;
  int _score = 0;
  int? _selected;
  bool _finished = false;

  int get _recommendedLevelIndex {
    if (_score <= 2) return 0; // B1
    if (_score <= 4) return 1; // B1+
    if (_score <= 6) return 2; // B2
    if (_score <= 8) return 3; // B2+
    if (_score <= 10) return 4; // C1
    return 5; // C2
  }

  void _next() {
    if (_selected == null) return;
    if (_selected == CurriculumData.placementQuestions[_index].correctIndex) {
      _score++;
    }
    if (_index + 1 >= CurriculumData.placementQuestions.length) {
      context.read<AppState>().applyPlacementResult(_recommendedLevelIndex);
      setState(() => _finished = true);
    } else {
      setState(() {
        _index++;
        _selected = null;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final questions = CurriculumData.placementQuestions;
    if (_finished) {
      final level = CurriculumData.levels[_recommendedLevelIndex];
      return Scaffold(
        body: SafeArea(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Text(
                  'مبارك! حُدّد مستواكِ بنجاح',
                  style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.navy),
                ),
                const SizedBox(height: 12),
                Text(
                  'نتيجتكِ: $_score من ${questions.length}',
                  style: const TextStyle(color: AppColors.inkMuted, fontSize: 15),
                ),
                const SizedBox(height: 24),
                AnimatedButterfly(
                  assetPath: level.assetPath,
                  width: 220,
                  height: 150,
                ),
                const SizedBox(height: 16),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                  decoration: BoxDecoration(
                    color: level.accent.withOpacity(0.14),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    '${level.badge} — «${level.mottoAr}»',
                    style: TextStyle(color: level.accent, fontWeight: FontWeight.w700),
                  ),
                ),
                const SizedBox(height: 10),
                Text(
                  level.nameAr,
                  style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w800, color: AppColors.navy),
                ),
                const SizedBox(height: 10),
                Text(
                  level.descriptionAr,
                  textAlign: TextAlign.center,
                  style: const TextStyle(color: AppColors.inkMuted, height: 1.6),
                ),
                const SizedBox(height: 30),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: () {
                      Navigator.of(context).pushReplacement(
                        MaterialPageRoute(builder: (_) => const MainShell()),
                      );
                    },
                    child: const Text('انطلقي إلى رحلة الفراشات'),
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    }

    final q = questions[_index];
    final progress = (_index + 1) / questions.length;
    return Scaffold(
      appBar: AppBar(title: const Text('اختبار تحديد المستوى')),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: LinearProgressIndicator(
                  value: progress,
                  minHeight: 8,
                  backgroundColor: AppColors.cream,
                  valueColor: const AlwaysStoppedAnimation(AppColors.gold),
                ),
              ),
              const SizedBox(height: 10),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('السؤال ${_index + 1} من ${questions.length}', style: const TextStyle(color: AppColors.inkMuted)),
                  Chip(
                    label: Text('مستوى ${q.levelTarget}', style: const TextStyle(fontSize: 12)),
                    backgroundColor: AppColors.champagne,
                    side: BorderSide.none,
                  ),
                ],
              ),
              const SizedBox(height: 18),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Directionality(
                        textDirection: TextDirection.ltr,
                        child: Text(
                          q.promptEn,
                          style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700, height: 1.5, color: AppColors.navy),
                        ),
                      ),
                      const SizedBox(height: 10),
                      Text('تلميح: ${q.hintAr}', style: const TextStyle(fontSize: 12.5, color: AppColors.goldDeep)),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),
              ...List.generate(q.options.length, (optIdx) {
                final active = _selected == optIdx;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: () => setState(() => _selected = optIdx),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 15),
                      decoration: BoxDecoration(
                        color: active ? AppColors.champagne : Colors.white,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(
                          color: active ? AppColors.gold : AppColors.border,
                          width: active ? 2 : 1,
                        ),
                      ),
                      child: Directionality(
                        textDirection: TextDirection.ltr,
                        child: Row(
                          children: [
                            Expanded(
                              child: Text(
                                q.options[optIdx],
                                style: const TextStyle(fontSize: 15.5, fontWeight: FontWeight.w600),
                              ),
                            ),
                            if (active) const Icon(Icons.check_circle, color: AppColors.goldDeep),
                          ],
                        ),
                      ),
                    ),
                  ),
                );
              }),
              const Spacer(),
              ElevatedButton(
                onPressed: _selected == null ? null : _next,
                child: Text(_index + 1 == questions.length ? 'اكتشفي مستواكِ' : 'السؤال التالي'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

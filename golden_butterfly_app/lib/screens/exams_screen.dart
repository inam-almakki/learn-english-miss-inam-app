import 'dart:async';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/curriculum_data.dart';
import '../models/app_models.dart';
import '../providers/app_state.dart';
import '../theme/app_theme.dart';

class ExamsScreen extends StatelessWidget {
  const ExamsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('الاختبارات الدولية')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Text(
            'نصائح، تدريبات، واختبارات تجريبية بمؤقت زمني لستة اختبارات عالمية.',
            style: TextStyle(color: AppColors.inkMuted, height: 1.5),
          ),
          const SizedBox(height: 14),
          ...CurriculumData.exams.map(
            (exam) => Card(
              margin: const EdgeInsets.only(bottom: 12),
              child: ListTile(
                contentPadding: const EdgeInsets.all(14),
                leading: CircleAvatar(
                  radius: 26,
                  backgroundColor: exam.color.withOpacity(0.14),
                  child: Text(
                    exam.name.substring(0, exam.name.length > 3 ? 3 : exam.name.length),
                    style: TextStyle(color: exam.color, fontWeight: FontWeight.w800, fontSize: 12),
                  ),
                ),
                title: Text(exam.name, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 17)),
                subtitle: Text('${exam.subtitleAr}\n${exam.mockMinutes} دقيقة · ${exam.targetScoreLabel}'),
                isThreeLine: true,
                trailing: ElevatedButton(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: exam.color,
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                  ),
                  onPressed: () {
                    Navigator.of(context).push(
                      MaterialPageRoute(builder: (_) => TimedMockScreen(exam: exam)),
                    );
                  },
                  child: const Text('اختبار'),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class TimedMockScreen extends StatefulWidget {
  final InternationalExam exam;
  const TimedMockScreen({super.key, required this.exam});

  @override
  State<TimedMockScreen> createState() => _TimedMockScreenState();
}

class _TimedMockScreenState extends State<TimedMockScreen> {
  late int _secondsLeft;
  Timer? _timer;
  int? _picked;
  int _qIndex = 0;
  int _correct = 0;
  bool _done = false;

  @override
  void initState() {
    super.initState();
    _secondsLeft = widget.exam.mockMinutes * 60;
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (_secondsLeft <= 0 || _done) {
        _timer?.cancel();
        if (!_done) setState(() => _done = true);
      } else {
        setState(() => _secondsLeft--);
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  String _fmt(int s) {
    final m = (s ~/ 60).toString().padLeft(2, '0');
    final r = (s % 60).toString().padLeft(2, '0');
    return '$m:$r';
  }

  @override
  Widget build(BuildContext context) {
    final q = widget.exam.questions[_qIndex];
    return Scaffold(
      appBar: AppBar(
        title: Text('${widget.exam.name} · اختبار تجريبي'),
        actions: [
          Center(
            child: Container(
              margin: const EdgeInsets.only(left: 14),
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
              decoration: BoxDecoration(
                color: AppColors.navy,
                borderRadius: BorderRadius.circular(14),
              ),
              child: Text(
                _fmt(_secondsLeft),
                style: const TextStyle(color: AppColors.goldBright, fontWeight: FontWeight.w700),
              ),
            ),
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(18),
        child: _done
            ? Center(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text('انتهى التدريب التجريبي لـ ${widget.exam.name}!',
                        style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
                    const SizedBox(height: 10),
                    Text('نتيجتكِ: $_correct من ${widget.exam.questions.length}'),
                    const SizedBox(height: 18),
                    ElevatedButton(
                      onPressed: () {
                        context.read<AppState>().awardXp(45);
                        Navigator.of(context).pop();
                      },
                      child: const Text('استلام +45 نقطة والعودة'),
                    ),
                  ],
                ),
              )
            : Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('نصائح ذهبية قبل البدء:', style: TextStyle(fontWeight: FontWeight.w800)),
                          const SizedBox(height: 6),
                          ...widget.exam.tipsAr.map((t) => Padding(
                                padding: const EdgeInsets.only(bottom: 4),
                                child: Text('• $t', style: const TextStyle(fontSize: 12.5, height: 1.5)),
                              )),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Directionality(
                    textDirection: TextDirection.ltr,
                    child: Text(q.promptEn, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
                  ),
                  const SizedBox(height: 12),
                  ...List.generate(q.options.length, (oi) {
                    return RadioListTile<int>(
                      value: oi,
                      groupValue: _picked,
                      onChanged: (v) => setState(() => _picked = v),
                      title: Directionality(textDirection: TextDirection.ltr, child: Text(q.options[oi])),
                    );
                  }),
                  if (_picked != null)
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: AppColors.champagne,
                        borderRadius: BorderRadius.circular(14),
                      ),
                      child: Text(q.explanationAr),
                    ),
                  const Spacer(),
                  ElevatedButton(
                    onPressed: _picked == null
                        ? null
                        : () {
                            if (_picked == q.correctIndex) _correct++;
                            if (_qIndex + 1 >= widget.exam.questions.length) {
                              setState(() => _done = true);
                            } else {
                              setState(() {
                                _qIndex++;
                                _picked = null;
                              });
                            }
                          },
                    child: const Text('التالي'),
                  ),
                ],
              ),
      ),
    );
  }
}

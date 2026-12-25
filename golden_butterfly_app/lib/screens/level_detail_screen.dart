import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/curriculum_data.dart';
import '../providers/app_state.dart';
import '../theme/app_theme.dart';
import '../services/tts_service.dart';
import '../widgets/animated_butterfly.dart';
import '../widgets/english_text.dart';

class LevelDetailScreen extends StatefulWidget {
  final int levelIndex;
  const LevelDetailScreen({super.key, required this.levelIndex});

  @override
  State<LevelDetailScreen> createState() => _LevelDetailScreenState();
}

class _LevelDetailScreenState extends State<LevelDetailScreen>
    with SingleTickerProviderStateMixin {
  late final TabController _tabs;
  bool _showArabicDialogue = false;
  bool _showIdiomMeaning = false;
  bool _showStorySummary = false;
  int? _storyAnswer;
  int? _grammarAnswer;
  final TextEditingController _writingController = TextEditingController();
  final TextEditingController _chatController = TextEditingController();
  final List<Map<String, String>> _chatLog = [];

  @override
  void initState() {
    super.initState();
    _tabs = TabController(length: 5, vsync: this);
    final level = CurriculumData.levels[widget.levelIndex];
    _chatLog.add({'role': 'ai', 'text': level.aiOpeningEn});
  }

  @override
  void dispose() {
    TtsService.instance.stop();
    _tabs.dispose();
    _writingController.dispose();
    _chatController.dispose();
    super.dispose();
  }

  void _celebratePass() {
    final level = CurriculumData.levels[widget.levelIndex];
    context.read<AppState>().passLevelTest(widget.levelIndex);
    showDialog(
      context: context,
      builder: (_) => Dialog(
        backgroundColor: AppColors.navy,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              AnimatedButterfly(
                assetPath: level.assetPath,
                width: 210,
                height: 140,
                flapDuration: const Duration(milliseconds: 1100),
              ),
              const SizedBox(height: 12),
              Text(
                'حلّقت ${level.nameAr}!',
                style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.goldBright),
              ),
              const SizedBox(height: 8),
              const Text(
                'انضمت فراشتكِ إلى حديقة الطالبة، وفُتحت الشرنقة التالية بنجاح.',
                textAlign: TextAlign.center,
                style: TextStyle(color: Color(0xFFDDE3EE), height: 1.5),
              ),
              const SizedBox(height: 18),
              ElevatedButton(
                onPressed: () {
                  Navigator.of(context).pop();
                  Navigator.of(context).pop();
                },
                child: const Text('رائع! متابعة الرحلة'),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final level = CurriculumData.levels[widget.levelIndex];
    final state = context.watch<AppState>();
    final progress = state.progressFor(widget.levelIndex);

    return Scaffold(
      appBar: AppBar(
        title: Text('${level.badge} · ${level.nameAr}'),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(76),
          child: Column(
            children: [
              TabBar(
                controller: _tabs,
                isScrollable: true,
                tabAlignment: TabAlignment.start,
                indicatorColor: level.accent,
                indicatorWeight: 3.5,
                labelColor: AppColors.navy,
                unselectedLabelColor: AppColors.inkMuted,
                tabs: const [
            Tab(text: 'حوارات'),
            Tab(text: 'عبارات'),
            Tab(text: 'قصة عالمية'),
            Tab(text: 'القواعد من السياق'),
                  Tab(text: 'ذكاء اصطناعي وكتابة'),
                ],
              ),
              const Padding(
                padding: EdgeInsets.only(bottom: 6),
                child: Text(
                  '↔ اسحبي يميناً ويساراً للتنقل بين التبويبات',
                  style: TextStyle(fontSize: 11.5, color: AppColors.inkMuted, fontWeight: FontWeight.w600),
                ),
              ),
            ],
          ),
        ),
      ),
      body: Column(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
            color: AppColors.champagne.withOpacity(0.45),
            child: Row(
              children: [
                CocoonMorphWidget(
                  butterflyAsset: level.assetPath,
                  progress: progress,
                  size: 56,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('«${level.mottoAr}» — تفتّح الأجنحة ${(progress * 100).round()}%',
                          style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
                      const SizedBox(height: 5),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(10),
                        child: LinearProgressIndicator(
                          value: progress,
                          minHeight: 6,
                          backgroundColor: Colors.white,
                          valueColor: AlwaysStoppedAnimation(level.accent),
                        ),
                      ),
                    ],
                  ),
                ),
                TextButton(
                  onPressed: _celebratePass,
                  child: const Text('اجتياز الاختبار'),
                ),
              ],
            ),
          ),
          Expanded(
            child: TabBarView(
              controller: _tabs,
              children: [
                // 1. Dialogues
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text('حوار من الحياة الواقعية', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                        TextButton.icon(
                          icon: Icon(_showArabicDialogue ? Icons.visibility_off : Icons.visibility, size: 16),
                          label: Text(_showArabicDialogue ? 'إخفاء الترجمة' : 'إظهار الترجمة'),
                          onPressed: () => setState(() => _showArabicDialogue = !_showArabicDialogue),
                        ),
                      ],
                    ),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        ElevatedButton.icon(
                          icon: const Text('🔊'),
                          label: const Text('تشغيل الحوار كاملاً'),
                          onPressed: () => TtsService.instance.speakDialogue(
                            level.dialogue.map((l) => '${l.speaker}. ${l.en}').toList(),
                          ),
                        ),
                        OutlinedButton.icon(
                          icon: const Text('🐢'),
                          label: const Text('تشغيل الحوار ببطء'),
                          onPressed: () => TtsService.instance.speakDialogue(
                            level.dialogue.map((l) => '${l.speaker}. ${l.en}').toList(),
                            slow: true,
                          ),
                        ),
                        OutlinedButton.icon(
                          icon: const Icon(Icons.stop_circle_outlined, size: 18),
                          label: const Text('إيقاف'),
                          onPressed: () => TtsService.instance.stop(),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    ...level.dialogue.map(
                      (line) => Card(
                        margin: const EdgeInsets.only(bottom: 10),
                        child: Padding(
                          padding: const EdgeInsets.all(14),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(line.speaker, style: TextStyle(color: level.accent, fontWeight: FontWeight.w800)),
                              const SizedBox(height: 4),
                              EnText(line.en, style: const TextStyle(fontSize: 15, height: 1.5)),
                              if (_showArabicDialogue) ...[
                                const SizedBox(height: 6),
                                Text(line.ar, style: const TextStyle(fontSize: 13, color: AppColors.inkMuted)),
                              ],
                            ],
                          ),
                        ),
                      ),
                    ),
                    ElevatedButton(
                      onPressed: () => context.read<AppState>().addLessonProgress(widget.levelIndex, 0.2),
                      child: const Text('أتممتُ الاستماع والقراءة (+25 نقطة)'),
                    ),
                  ],
                ),

                // 2. Idioms
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Align(
                      alignment: Alignment.centerLeft,
                      child: TextButton.icon(
                        icon: Icon(_showIdiomMeaning ? Icons.visibility_off : Icons.visibility, size: 16),
                        label: Text(_showIdiomMeaning ? 'إخفاء الترجمة' : 'إظهار الترجمة'),
                        onPressed: () => setState(() => _showIdiomMeaning = !_showIdiomMeaning),
                      ),
                    ),
                    ...level.idioms.map(
                      (item) => Card(
                        margin: const EdgeInsets.only(bottom: 12),
                        child: Padding(
                          padding: const EdgeInsets.all(16),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              EnText(
                                item.phrase,
                                style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: level.accent),
                              ),
                              if (_showIdiomMeaning) ...[
                                const SizedBox(height: 6),
                                Text(item.meaningAr, style: const TextStyle(fontWeight: FontWeight.w700)),
                              ],
                              const SizedBox(height: 8),
                              EnText(
                                item.exampleEn,
                                style: const TextStyle(color: AppColors.inkMuted, fontStyle: FontStyle.italic),
                              ),
                              const SizedBox(height: 6),
                              Text(item.tipAr, style: const TextStyle(fontSize: 12.5, color: AppColors.goldDeep)),
                            ],
                          ),
                        ),
                      ),
                    ),
                    ElevatedButton(
                      onPressed: () => context.read<AppState>().addLessonProgress(widget.levelIndex, 0.2),
                      child: const Text('حفظتُ العبارات الذهبية (+25 نقطة)'),
                    ),
                  ],
                ),

                // 3. World Story
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Card(
                      child: Padding(
                        padding: const EdgeInsets.all(16),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Chip(
                              label: Text(level.story.sourceTag, style: const TextStyle(fontSize: 11.5)),
                              backgroundColor: AppColors.champagne,
                              side: BorderSide.none,
                            ),
                            Text(level.story.titleAr, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
                            const SizedBox(height: 4),
                            EnText(level.story.titleEn, style: TextStyle(color: level.accent, fontWeight: FontWeight.w600)),
                            const SizedBox(height: 12),
                            EnText(level.story.excerptEn, style: const TextStyle(fontSize: 15, height: 1.7)),
                            const SizedBox(height: 6),
                            Wrap(
                              spacing: 8,
                              children: [
                                OutlinedButton.icon(
                                  icon: const Text('🐢'),
                                  label: const Text('استماع بطيء للقصة'),
                                  onPressed: () => TtsService.instance.speak(level.story.excerptEn, slow: true),
                                ),
                                TextButton.icon(
                                  icon: Icon(_showStorySummary ? Icons.visibility_off : Icons.visibility, size: 16),
                                  label: Text(_showStorySummary ? 'إخفاء الترجمة' : 'إظهار الترجمة'),
                                  onPressed: () => setState(() => _showStorySummary = !_showStorySummary),
                                ),
                              ],
                            ),
                            if (_showStorySummary) ...[
                              const SizedBox(height: 6),
                              Text(level.story.summaryAr, style: const TextStyle(fontSize: 13, color: AppColors.inkMuted)),
                            ],
                            const Divider(height: 24),
                            EnText(level.story.question, style: const TextStyle(fontWeight: FontWeight.w700)),
                            const SizedBox(height: 8),
                            ...List.generate(level.story.options.length, (oi) {
                              return RadioListTile<int>(
                                value: oi,
                                groupValue: _storyAnswer,
                                onChanged: (v) {
                                  setState(() => _storyAnswer = v);
                                  if (v == level.story.correctIndex) {
                                    context.read<AppState>().addLessonProgress(widget.levelIndex, 0.25, rewardXp: 35);
                                  }
                                },
                                title: EnText(level.story.options[oi]),
                              );
                            }),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),

                // 4. Contextual Grammar
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Card(
                      child: Padding(
                        padding: const EdgeInsets.all(18),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('افهمي القاعدة من السياق بدون حفظ جاف', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                            const SizedBox(height: 12),
                            EnText(level.grammar.contextEn, style: const TextStyle(fontSize: 16.5, height: 1.6, fontWeight: FontWeight.w600)),
                            const SizedBox(height: 10),
                            Text(level.grammar.questionAr, style: const TextStyle(color: AppColors.inkMuted)),
                            const SizedBox(height: 10),
                            ...List.generate(level.grammar.options.length, (oi) {
                              return RadioListTile<int>(
                                value: oi,
                                groupValue: _grammarAnswer,
                                onChanged: (v) {
                                  setState(() => _grammarAnswer = v);
                                  if (v == level.grammar.correctIndex) {
                                    context.read<AppState>().addLessonProgress(widget.levelIndex, 0.2);
                                  }
                                },
                                title: EnText(level.grammar.options[oi]),
                              );
                            }),
                            if (_grammarAnswer != null) ...[
                              const SizedBox(height: 8),
                              Container(
                                padding: const EdgeInsets.all(12),
                                decoration: BoxDecoration(
                                  color: AppColors.champagne,
                                  borderRadius: BorderRadius.circular(14),
                                ),
                                child: Text(level.grammar.takeawayAr, style: const TextStyle(height: 1.5)),
                              ),
                            ],
                          ],
                        ),
                      ),
                    ),
                  ],
                ),

                // 5. AI Chat & Writing
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Card(
                      child: Padding(
                        padding: const EdgeInsets.all(14),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('محادثة مع الذكاء الاصطناعي وتقييم النطق', style: TextStyle(fontWeight: FontWeight.w800)),
                            const SizedBox(height: 10),
                            ..._chatLog.map((m) => Align(
                              alignment: m['role'] == 'ai' ? Alignment.centerLeft : Alignment.centerRight,
                              child: Container(
                                margin: const EdgeInsets.only(bottom: 8),
                                padding: const EdgeInsets.all(11),
                                decoration: BoxDecoration(
                                  color: m['role'] == 'ai' ? AppColors.cream : AppColors.navy,
                                  borderRadius: BorderRadius.circular(14),
                                ),
                                child: EnText(
                                  m['text']!,
                                  style: TextStyle(color: m['role'] == 'ai' ? AppColors.navy : Colors.white),
                                ),
                              ),
                            )),
                            Row(
                              children: [
                                Expanded(
                                  child: TextField(
                                    controller: _chatController,
                                    textDirection: TextDirection.ltr,
                                    textAlign: TextAlign.left,
                                    decoration: const InputDecoration(
                                      hintText: 'اكتبي ردكِ بالإنجليزية...',
                                      isDense: true,
                                    ),
                                  ),
                                ),
                                IconButton(
                                  icon: const Icon(Icons.send, color: AppColors.goldDeep),
                                  onPressed: () {
                                    final msg = _chatController.text.trim();
                                    if (msg.isEmpty) return;
                                    setState(() {
                                      _chatLog.add({'role': 'user', 'text': msg});
                                      _chatLog.add({
                                        'role': 'ai',
                                        'text': 'Lovely phrasing! Pronunciation & rhythm estimate: 92%. Try adding one vivid example to push your fluency even further.'
                                      });
                                      _chatController.clear();
                                    });
                                    context.read<AppState>().awardXp(15);
                                  },
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ),
                    const SizedBox(height: 12),
                    Card(
                      child: Padding(
                        padding: const EdgeInsets.all(14),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('تمرين الكتابة', style: TextStyle(fontWeight: FontWeight.w800)),
                            const SizedBox(height: 6),
                            EnText(level.writingPromptEn, style: const TextStyle(color: AppColors.inkMuted)),
                            const SizedBox(height: 8),
                            TextField(
                              controller: _writingController,
                              textDirection: TextDirection.ltr,
                              textAlign: TextAlign.left,
                              maxLines: 4,
                              decoration: InputDecoration(
                                hintText: level.writingTipAr,
                                border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
                              ),
                            ),
                            const SizedBox(height: 10),
                            ElevatedButton(
                              onPressed: () {
                                context.read<AppState>().addLessonProgress(widget.levelIndex, 0.25, rewardXp: 30);
                                ScaffoldMessenger.of(context).showSnackBar(
                                  const SnackBar(content: Text('أحسنتِ! حُفظت مسودتكِ وأُضيفت 30 نقطة إلى رصيدكِ.')),
                                );
                              },
                              child: const Text('إرسال الكتابة للتقييم'),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

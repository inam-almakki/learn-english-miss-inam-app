import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/curriculum_data.dart';
import '../providers/app_state.dart';
import '../theme/app_theme.dart';
import '../widgets/english_text.dart';
import '../widgets/animated_butterfly.dart';

class GamesScreen extends StatefulWidget {
  const GamesScreen({super.key});

  @override
  State<GamesScreen> createState() => _GamesScreenState();
}

class _GamesScreenState extends State<GamesScreen> {
  final Map<String, String> _pairs = const {
    'Break the ice': 'كسر الجمود',
    'Go the extra mile': 'بذل جهد إضافي',
    'Food for thought': 'فكرة تستحق التأمل',
  };
  String? _selectedEn;
  final Set<String> _matched = {};

  @override
  Widget build(BuildContext context) {
    final state = context.watch<AppState>();
    return Scaffold(
      appBar: AppBar(title: const Text('المتعة والتحديات اليومية')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('التحديات اليومية', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
                  const SizedBox(height: 10),
                  _challengeTile(state, 'c1', 'استمعي لحوار واحد من مستواكِ', 20),
                  _challengeTile(state, 'c2', 'اقرئي فقرة من قصة عالمية', 25),
                  _challengeTile(state, 'c3', 'سجّلي 3 جمل مع مدرب النطق', 30),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('لعبة مطابقة العبارات الذهبية', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: _pairs.keys.map((en) {
                      final done = _matched.contains(en);
                      final sel = _selectedEn == en;
                      return ChoiceChip(
                        label: Directionality(
                          textDirection: TextDirection.ltr,
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [Text(en), SpeakButton(en)],
                          ),
                        ),
                        selected: sel || done,
                        onSelected: done ? null : (_) => setState(() => _selectedEn = en),
                      );
                    }).toList(),
                  ),
                  const Divider(height: 22),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: _pairs.entries.map((entry) {
                      final done = _matched.contains(entry.key);
                      return ActionChip(
                        label: Text(entry.value),
                        onPressed: done || _selectedEn == null
                            ? null
                            : () {
                                if (_selectedEn == entry.key) {
                                  setState(() {
                                    _matched.add(entry.key);
                                    _selectedEn = null;
                                  });
                                  state.awardXp(20);
                                }
                              },
                      );
                    }).toList(),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),
          const Text('فراشات نادرة كمكافآت', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
          const SizedBox(height: 10),
          Row(
            children: CurriculumData.rareButterflies.map((rb) {
              final open = state.isRareUnlocked(rb);
              return Expanded(
                child: Card(
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  child: Padding(
                    padding: const EdgeInsets.all(12),
                    child: Column(
                      children: [
                        AnimatedButterfly(assetPath: rb.assetPath, width: 110, height: 76, locked: !open),
                        const SizedBox(height: 6),
                        Text(rb.nameAr, textAlign: TextAlign.center, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
                        const SizedBox(height: 4),
                        Text(rb.unlockRuleAr, textAlign: TextAlign.center, style: const TextStyle(fontSize: 11, color: AppColors.inkMuted)),
                      ],
                    ),
                  ),
                ),
              );
            }).toList(),
          ),
        ],
      ),
    );
  }

  Widget _challengeTile(AppState state, String id, String label, int xp) {
    final done = state.isChallengeDone(id);
    return CheckboxListTile(
      value: done,
      onChanged: done ? null : (_) => state.toggleDailyChallenge(id, xp),
      title: Text(label),
      subtitle: Text('+$xp نقطة'),
      activeColor: AppColors.goldDeep,
      contentPadding: EdgeInsets.zero,
    );
  }
}

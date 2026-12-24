import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../data/curriculum_data.dart';
import '../models/app_models.dart';

class AppState extends ChangeNotifier {
  int _xp = 80;
  int _streakDays = 4;
  int _unlockedLevelIndex = 0; // 0 = B1
  bool _hasCompletedPlacement = false;
  final Map<int, double> _levelProgress = {0: 0.35};
  final Set<int> _completedLevelTests = {};
  final Set<String> _completedChallenges = {};

  int get xp => _xp;
  int get streakDays => _streakDays;
  int get unlockedLevelIndex => _unlockedLevelIndex;
  bool get hasCompletedPlacement => _hasCompletedPlacement;
  Set<int> get completedLevelTests => _completedLevelTests;

  double progressFor(int index) => _levelProgress[index] ?? 0.0;

  bool isLevelUnlocked(int index) => index <= _unlockedLevelIndex;

  bool isRareUnlocked(RareButterfly b) => _xp >= b.requiredXp;

  List<ButterflyLevel> get gardenButterflies {
    final list = <ButterflyLevel>[];
    for (var i = 0; i < CurriculumData.levels.length; i++) {
      if (_completedLevelTests.contains(i) || i < _unlockedLevelIndex) {
        list.add(CurriculumData.levels[i]);
      }
    }
    return list;
  }

  Future<void> loadFromDisk() async {
    final prefs = await SharedPreferences.getInstance();
    _xp = prefs.getInt('xp') ?? 80;
    _streakDays = prefs.getInt('streak') ?? 4;
    _unlockedLevelIndex = prefs.getInt('unlocked_idx') ?? 0;
    _hasCompletedPlacement = prefs.getBool('placement_done') ?? false;
    final passed = prefs.getStringList('passed_levels') ?? [];
    _completedLevelTests
      ..clear()
      ..addAll(passed.map(int.parse));
    notifyListeners();
  }

  Future<void> _save() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt('xp', _xp);
    await prefs.setInt('streak', _streakDays);
    await prefs.setInt('unlocked_idx', _unlockedLevelIndex);
    await prefs.setBool('placement_done', _hasCompletedPlacement);
    await prefs.setStringList(
      'passed_levels',
      _completedLevelTests.map((e) => e.toString()).toList(),
    );
  }

  void applyPlacementResult(int levelIndex) {
    _hasCompletedPlacement = true;
    if (levelIndex > _unlockedLevelIndex) {
      _unlockedLevelIndex = levelIndex;
    }
    _levelProgress[levelIndex] = (_levelProgress[levelIndex] ?? 0.0).clamp(0.2, 1.0);
    _xp += 40;
    _save();
    notifyListeners();
  }

  void addLessonProgress(int levelIndex, double delta, {int rewardXp = 25}) {
    final next = ((_levelProgress[levelIndex] ?? 0.0) + delta).clamp(0.0, 1.0);
    _levelProgress[levelIndex] = next;
    _xp += rewardXp;
    _save();
    notifyListeners();
  }

  void passLevelTest(int levelIndex) {
    _levelProgress[levelIndex] = 1.0;
    _completedLevelTests.add(levelIndex);
    if (levelIndex + 1 < CurriculumData.levels.length &&
        levelIndex + 1 > _unlockedLevelIndex) {
      _unlockedLevelIndex = levelIndex + 1;
    }
    _xp += 100;
    _save();
    notifyListeners();
  }

  void toggleDailyChallenge(String id, int rewardXp) {
    if (_completedChallenges.add(id)) {
      _xp += rewardXp;
      _save();
      notifyListeners();
    }
  }

  bool isChallengeDone(String id) => _completedChallenges.contains(id);

  void awardXp(int amount) {
    _xp += amount;
    _save();
    notifyListeners();
  }
}

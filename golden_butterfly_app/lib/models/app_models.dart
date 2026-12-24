import 'package:flutter/material.dart';

enum LevelCode { b1, b1Plus, b2, b2Plus, c1, c2 }

class DialogueLine {
  final String speaker;
  final String en;
  final String ar;
  final String? audioUrl;

  const DialogueLine({
    required this.speaker,
    required this.en,
    required this.ar,
    this.audioUrl,
  });
}

class IdiomCardItem {
  final String phrase;
  final String meaningAr;
  final String exampleEn;
  final String tipAr;

  const IdiomCardItem({
    required this.phrase,
    required this.meaningAr,
    required this.exampleEn,
    required this.tipAr,
  });
}

class StoryItem {
  final String titleEn;
  final String titleAr;
  final String sourceTag; // Public Domain / Original
  final String remoteAudioPath;
  final String remoteJsonPath;
  final String excerptEn;
  final String summaryAr;
  final String question;
  final List<String> options;
  final int correctIndex;

  const StoryItem({
    required this.titleEn,
    required this.titleAr,
    required this.sourceTag,
    required this.remoteAudioPath,
    required this.remoteJsonPath,
    required this.excerptEn,
    required this.summaryAr,
    required this.question,
    required this.options,
    required this.correctIndex,
  });
}

class ContextualGrammarItem {
  final String contextEn;
  final String questionAr;
  final List<String> options;
  final int correctIndex;
  final String takeawayAr;

  const ContextualGrammarItem({
    required this.contextEn,
    required this.questionAr,
    required this.options,
    required this.correctIndex,
    required this.takeawayAr,
  });
}

class ButterflyLevel {
  final LevelCode code;
  final String badge;
  final String nameAr;
  final String nameEn;
  final String mottoAr;
  final String descriptionAr;
  final String assetPath;
  final Color accent;
  final Color glow;
  final List<DialogueLine> dialogue;
  final List<IdiomCardItem> idioms;
  final StoryItem story;
  final ContextualGrammarItem grammar;
  final String writingPromptEn;
  final String writingTipAr;
  final String aiOpeningEn;

  const ButterflyLevel({
    required this.code,
    required this.badge,
    required this.nameAr,
    required this.nameEn,
    required this.mottoAr,
    required this.descriptionAr,
    required this.assetPath,
    required this.accent,
    required this.glow,
    required this.dialogue,
    required this.idioms,
    required this.story,
    required this.grammar,
    required this.writingPromptEn,
    required this.writingTipAr,
    required this.aiOpeningEn,
  });
}

class PlacementQuestion {
  final String levelTarget;
  final String promptEn;
  final List<String> options;
  final int correctIndex;
  final String hintAr;

  const PlacementQuestion({
    required this.levelTarget,
    required this.promptEn,
    required this.options,
    required this.correctIndex,
    required this.hintAr,
  });
}

class ExamQuestion {
  final String promptEn;
  final List<String> options;
  final int correctIndex;
  final String explanationAr;

  const ExamQuestion({
    required this.promptEn,
    required this.options,
    required this.correctIndex,
    required this.explanationAr,
  });
}

class InternationalExam {
  final String id;
  final String name;
  final String subtitleAr;
  final int mockMinutes;
  final String targetScoreLabel;
  final Color color;
  final List<String> tipsAr;
  final List<ExamQuestion> questions;

  const InternationalExam({
    required this.id,
    required this.name,
    required this.subtitleAr,
    required this.mockMinutes,
    required this.targetScoreLabel,
    required this.color,
    required this.tipsAr,
    required this.questions,
  });
}

class RareButterfly {
  final String id;
  final String nameAr;
  final String unlockRuleAr;
  final String assetPath;
  final int requiredXp;

  const RareButterfly({
    required this.id,
    required this.nameAr,
    required this.unlockRuleAr,
    required this.assetPath,
    required this.requiredXp,
  });
}

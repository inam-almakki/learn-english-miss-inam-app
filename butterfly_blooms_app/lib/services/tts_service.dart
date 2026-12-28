import 'package:flutter_tts/flutter_tts.dart';

/// English text-to-speech that runs on the phone itself (Android/iOS TTS),
/// so the 🔊 buttons work inside the installed APK without audio files.
class TtsService {
  TtsService._();
  static final TtsService instance = TtsService._();

  final FlutterTts _tts = FlutterTts();
  bool _ready = false;
  int _token = 0;

  Future<void> _ensureReady() async {
    if (_ready) return;
    await _tts.setLanguage('en-US');
    await _tts.setPitch(1.0);
    await _tts.setVolume(1.0);
    await _tts.awaitSpeakCompletion(true);
    _ready = true;
  }

  String _clean(String text) {
    return text
        .replaceAll(RegExp(r'_{2,}'), ' blank ')
        .replaceAll('"', '')
        .replaceAll('“', '')
        .replaceAll('”', '')
        .trim();
  }

  Future<void> speak(String text, {bool slow = false}) async {
    final token = ++_token;
    await _ensureReady();
    await _tts.stop();
    if (token != _token) return;
    await _tts.setSpeechRate(slow ? 0.28 : 0.45);
    await _tts.speak(_clean(text));
  }

  Future<void> speakDialogue(List<String> lines, {bool slow = false}) async {
    final token = ++_token;
    await _ensureReady();
    await _tts.stop();
    if (token != _token) return;
    await _tts.setSpeechRate(slow ? 0.28 : 0.45);
    for (final line in lines) {
      if (token != _token) return;
      await _tts.speak(_clean(line));
      await Future<void>.delayed(const Duration(milliseconds: 220));
    }
  }

  Future<void> stop() async {
    _token++;
    await _tts.stop();
  }
}

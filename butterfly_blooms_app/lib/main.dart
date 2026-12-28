import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:url_launcher/url_launcher.dart';
import 'services/tts_service.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(const SystemUiOverlayStyle(
    statusBarColor: Color(0xFF1D0D2C),
    statusBarIconBrightness: Brightness.light,
    statusBarBrightness: Brightness.dark,
    systemNavigationBarColor: Color(0xFF1D0D2C),
    systemNavigationBarIconBrightness: Brightness.light,
  ));
  runApp(const InamsButterflyApp());
}

class InamsButterflyApp extends StatelessWidget {
  const InamsButterflyApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: "Inam's Butterfly",
      debugShowCheckedModeBanner: false,
      theme: ThemeData(useMaterial3: true, scaffoldBackgroundColor: const Color(0xFF1D0D2C)),
      home: const AppShell(),
    );
  }
}

/// Inam's Butterfly (A1–B2) web app in a WebView, with English speech from
/// the phone's own TTS engine so the speaker buttons work inside the APK.
class AppShell extends StatefulWidget {
  const AppShell({super.key});
  @override
  State<AppShell> createState() => _AppShellState();
}

class _AppShellState extends State<AppShell> {
  late final WebViewController _controller;

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF1D0D2C))
      ..addJavaScriptChannel('TTSBridge', onMessageReceived: _onTtsMessage)
      ..setNavigationDelegate(NavigationDelegate(
        onNavigationRequest: (request) async {
          final uri = Uri.tryParse(request.url);
          if (uri != null && (uri.scheme == 'http' || uri.scheme == 'https')) {
            try { await launchUrl(uri, mode: LaunchMode.externalApplication); } catch (_) {}
            return NavigationDecision.prevent;
          }
          return NavigationDecision.navigate;
        },
      ))
      ..loadFlutterAsset('assets/app.html');
  }

  void _onTtsMessage(JavaScriptMessage message) {
    try {
      final data = jsonDecode(message.message) as Map<String, dynamic>;
      if (data['stop'] == true) {
        TtsService.instance.stop();
        return;
      }
      if (data['texts'] is List) {
        TtsService.instance.speakDialogue(
            (data['texts'] as List).map((e) => e.toString()).toList());
      } else if (data['text'] != null) {
        TtsService.instance.speak(data['text'].toString());
      }
    } catch (_) {}
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF1D0D2C),
      body: SafeArea(
        child: PopScope(
          canPop: false,
          onPopInvokedWithResult: (didPop, _) async {
            if (didPop) return;
            if (await _controller.canGoBack()) await _controller.goBack();
          },
          child: WebViewWidget(controller: _controller),
        ),
      ),
    );
  }
}

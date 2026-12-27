import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
import 'services/tts_service.dart';
import 'dart:io';
import 'package:path_provider/path_provider.dart';
import 'package:share_plus/share_plus.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:timezone/data/latest_all.dart' as tzdata;
import 'package:timezone/timezone.dart' as tz;
import 'package:flutter_timezone/flutter_timezone.dart';
import 'package:permission_handler/permission_handler.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(const SystemUiOverlayStyle(
    statusBarColor: Color(0xFF141D2E),
    statusBarIconBrightness: Brightness.light,
    statusBarBrightness: Brightness.dark,
    systemNavigationBarColor: Colors.white,
    systemNavigationBarIconBrightness: Brightness.dark,
  ));
  runApp(const GoldenButterflyApp());
}

class GoldenButterflyApp extends StatelessWidget {
  const GoldenButterflyApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: "Inam's Golden Butterfly",
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFF141D2E),
      ),
      home: const AppShell(),
    );
  }
}

/// The adopted app itself (assets/app.html), with English speech from the
/// phone's own TTS engine so 🔊 works inside the APK.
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
      ..setBackgroundColor(const Color(0xFF141D2E))
      ..addJavaScriptChannel('TTSBridge', onMessageReceived: _onTtsMessage)
      ..addJavaScriptChannel('ShareBridge', onMessageReceived: _onShareMessage)
      ..addJavaScriptChannel('LinkBridge', onMessageReceived: _onLinkMessage)
      ..addJavaScriptChannel('BackupBridge', onMessageReceived: _onBackupMessage)
      ..addJavaScriptChannel('NotifyBridge', onMessageReceived: _onNotifyMessage)
      ..addJavaScriptChannel('MicSettingsBridge', onMessageReceived: _onMicSettingsMessage)
      ..loadFlutterAsset('assets/app.html');
    // Allow the in-app voice recorder (getUserMedia) to use the microphone.
    final platform = _controller.platform;
    if (platform is AndroidWebViewController) {
      platform.setOnPlatformPermissionRequest((request) {
        request.grant();
      });
    }
  }

  final _notifications = FlutterLocalNotificationsPlugin();
  bool _notificationsReady = false;

  Future<void> _initNotifications() async {
    if (_notificationsReady) return;
    tzdata.initializeTimeZones();
    try { tz.setLocalLocation(tz.getLocation(await FlutterTimezone.getLocalTimezone())); } catch (_) {}
    await _notifications.initialize(const InitializationSettings(
      android: AndroidInitializationSettings('@mipmap/ic_launcher'),
    ));
    _notificationsReady = true;
  }

  Future<void> _onNotifyMessage(JavaScriptMessage message) async {
    try {
      final data = jsonDecode(message.message) as Map<String, dynamic>;
      final parts = (data['time'] as String? ?? '19:00').split(':');
      final hour = int.parse(parts[0]); final minute = int.parse(parts[1]);
      await _initNotifications();
      if (data['request'] == true) {
        await _notifications.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()?.requestNotificationsPermission();
      }
      final now = tz.TZDateTime.now(tz.local);
      var when = tz.TZDateTime(tz.local, now.year, now.month, now.day, hour, minute);
      if (!when.isAfter(now)) when = tz.TZDateTime(tz.local, now.year, now.month, now.day + 1, hour, minute);
      await _notifications.zonedSchedule(
        1,
        "Inam's Golden Butterfly 🦋",
        'وقت تعلّم الإنجليزية اليوم — قصّة واحدة تكفي',
        when,
        const NotificationDetails(android: AndroidNotificationDetails(
          'daily_reminder', 'التذكير اليومي',
          channelDescription: 'تذكير يومي بتعلّم الإنجليزية',
          importance: Importance.high, priority: Priority.high,
        )),
        androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
        matchDateTimeComponents: DateTimeComponents.time,
      );
    } catch (_) {}
  }

  Future<void> _onBackupMessage(JavaScriptMessage message) async {
    try {
      final dir = await getTemporaryDirectory();
      final file = File('${dir.path}/golden-butterfly-backup.json');
      await file.writeAsString(message.message);
      await Share.shareXFiles([XFile(file.path)], text: "Inam's Golden Butterfly - Backup");
    } catch (_) {}
  }

  Future<void> _onMicSettingsMessage(JavaScriptMessage message) async {
    try { await openAppSettings(); } catch (_) {}
  }

  Future<void> _onLinkMessage(JavaScriptMessage message) async {
    final uri = Uri.tryParse(message.message);
    if (uri != null) {
      try { await launchUrl(uri, mode: LaunchMode.externalApplication); } catch (_) {}
    }
  }

  Future<void> _onShareMessage(JavaScriptMessage message) async {
    try {
      final data = jsonDecode(message.message) as Map<String, dynamic>;
      final b64 = (data['png'] as String).split(',').last;
      final dir = await getTemporaryDirectory();
      final file = File('${dir.path}/golden-butterfly-certificate.png');
      await file.writeAsBytes(base64Decode(b64));
      await Share.shareXFiles([XFile(file.path)],
          text: "Inam's Golden Butterfly - Certificate");
    } catch (_) {}
  }

  void _onTtsMessage(JavaScriptMessage message) {
    try {
      final data = jsonDecode(message.message) as Map<String, dynamic>;
      if (data['stop'] == true) {
        TtsService.instance.stop();
        return;
      }
      final rate = (data['rate'] as num?)?.toDouble() ?? 0.92;
      final slow = rate < 0.85;
      final lines = data['lines'];
      if (lines is List) {
        TtsService.instance
            .speakDialogue(lines.map((e) => e.toString()).toList(), slow: slow);
      } else if (data['text'] != null) {
        TtsService.instance.speak(data['text'].toString(), slow: slow);
      }
    } catch (_) {}
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF141D2E),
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

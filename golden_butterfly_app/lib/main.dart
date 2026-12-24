import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';
import 'providers/app_state.dart';
import 'screens/welcome_screen.dart';
import 'theme/app_theme.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final appState = AppState();
  await appState.loadFromDisk();

  runApp(
    ChangeNotifierProvider.value(
      value: appState,
      child: const GoldenButterflyApp(),
    ),
  );
}

class GoldenButterflyApp extends StatelessWidget {
  const GoldenButterflyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: "Inaam's Golden Butterfly – فراشة إنعام الذهبية",
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme(),
      locale: const Locale('ar'),
      supportedLocales: const [Locale('ar'), Locale('en')],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      home: const WelcomeScreen(),
    );
  }
}

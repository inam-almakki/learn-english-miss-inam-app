import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

class AppColors {
  // Royal Ivory, Champagne & Antique Gold palette
  static const Color ivory = Color(0xFFFAF6EE);
  static const Color cream = Color(0xFFF3ECDC);
  static const Color cardWhite = Color(0xFFFFFFFF);
  static const Color gold = Color(0xFFC9A043);
  static const Color goldBright = Color(0xFFE5C467);
  static const Color goldDeep = Color(0xFF9A7320);
  static const Color champagne = Color(0xFFF5E9CA);

  // Midnight Velvet Navy (luxury contrast)
  static const Color navy = Color(0xFF141D2E);
  static const Color navySoft = Color(0xFF1F2D45);
  static const Color ink = Color(0xFF1E2430);
  static const Color inkMuted = Color(0xFF666D7D);
  static const Color border = Color(0xFFE6DEC9);

  // Butterfly Level Accents
  static const Color b1Gold = Color(0xFFD4A63A);
  static const Color b1PlusEmerald = Color(0xFF0E6F52);
  static const Color b2Sapphire = Color(0xFF1A4FA3);
  static const Color b2PlusViolet = Color(0xFF6C3AA8);
  static const Color c1Coral = Color(0xFFB3293E);
  static const Color c2Royal = Color(0xFF9C54B8);

  // Status
  static const Color success = Color(0xFF18805B);
  static const Color warning = Color(0xFFD9822B);
  static const Color danger = Color(0xFFC0392B);
}

class AppTheme {
  static ThemeData lightTheme() {
    final base = ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      fontFamily: 'Amiri',
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.gold,
        primary: AppColors.gold,
        secondary: AppColors.navy,
        surface: AppColors.ivory,
      ),
      scaffoldBackgroundColor: AppColors.ivory,
    );

    return base.copyWith(
      textTheme: base.textTheme.apply(
        fontFamily: 'Amiri',
        bodyColor: AppColors.ink,
        displayColor: AppColors.navy,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.ivory,
        systemOverlayStyle: SystemUiOverlayStyle(
          statusBarColor: AppColors.navy,
          statusBarIconBrightness: Brightness.light,
          statusBarBrightness: Brightness.dark,
          systemNavigationBarColor: Colors.white,
          systemNavigationBarIconBrightness: Brightness.dark,
        ),
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: true,
        foregroundColor: AppColors.navy,
        titleTextStyle: TextStyle(
          fontFamily: 'Amiri',
          fontSize: 20,
          fontWeight: FontWeight.w700,
          color: AppColors.navy,
        ),
      ),
      cardTheme: CardThemeData(
        color: AppColors.cardWhite,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(22),
          side: const BorderSide(color: AppColors.border, width: 1),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.gold,
          foregroundColor: AppColors.navy,
          elevation: 0,
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(18),
          ),
          textStyle: const TextStyle(
            fontFamily: 'Amiri',
            fontSize: 16,
            fontWeight: FontWeight.w700,
          ),
        ),
      ),
    );
  }
}

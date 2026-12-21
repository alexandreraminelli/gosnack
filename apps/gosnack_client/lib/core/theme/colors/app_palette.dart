// ignore_for_file: public_member_api_docs - Os nomes das cores são
// autodescritivas

import 'package:gosnack_client/core/theme/colors/colors.dart';
import 'package:material_ui/material_ui.dart';

/// Cores que variam entre o tema claro e o escuro.
@immutable
class AppPalette extends ThemeExtension<AppPalette> {
  // ------------------------------------------------------------------------ //
  //                                Constructor                               //
  // ------------------------------------------------------------------------ //
  /// Construtor do [AppPalette] que recebe todas as cores necessárias para o
  /// tema.
  const new({
    // Accent --------------------------------------------------------------- //
    required this.accent,
    required this.accentForeground,
    required this.accentSoftForeground,

    // Default -------------------------------------------------------------- //
    required this.defaultColor,
    required this.defaultForeground,

    // Success -------------------------------------------------------------- //
    required this.success,
    required this.successForeground,

    // Warning -------------------------------------------------------------- //
    required this.warning,
    required this.warningForeground,

    // Danger --------------------------------------------------------------- //
    required this.danger,
    required this.dangerForeground,

    // Separator ------------------------------------------------------------ //
    required this.separator,
    required this.separatorSecondary,
    required this.separatorTertiary,

    // Foreground ----------------------------------------------------------- //
    required this.foreground,
    required this.muted,
    required this.segment,
    required this.overlay,

    // Field ---------------------------------------------------------------- //
    required this.fieldBorder,
    required this.fieldBackground,
    required this.fieldForeground,

    // Surface -------------------------------------------------------------- //
    required this.surface,
    required this.surfaceForeground,
    required this.surfaceSecondary,
    required this.surfaceSecondaryForeground,
    required this.surfaceTertiary,
    required this.surfaceTertiaryForeground,

    // Background ----------------------------------------------------------- //
    required this.background,
    required this.backgroundSecondary,
    required this.backgroundTertiary,
    required this.backgroundInverse,
  });

  // ------------------------------------------------------------------------ //
  //                               Color Tokens                               //
  // ------------------------------------------------------------------------ //

  // Accent (Primary) ------------------------------------------------------- //
  final Color accent;
  final Color accentForeground;
  final Color accentSoftForeground;

  // Default ---------------------------------------------------------------- //
  final Color defaultColor;
  final Color defaultForeground;

  // Success ---------------------------------------------------------------- //
  final Color success;
  final Color successForeground;

  // Warning ---------------------------------------------------------------- //
  final Color warning;
  final Color warningForeground;

  // Danger ----------------------------------------------------------------- //
  final Color danger;
  final Color dangerForeground;

  // Separator -------------------------------------------------------------- //
  final Color separator;
  final Color separatorSecondary;
  final Color separatorTertiary;

  // Foreground ------------------------------------------------------------- //
  final Color foreground;
  final Color muted;
  final Color segment;
  final Color overlay;

  // Field ------------------------------------------------------------------ //
  final Color fieldBackground;
  final Color fieldForeground;
  final Color fieldBorder;

  // Surface ---------------------------------------------------------------- //
  final Color surface;
  final Color surfaceForeground;
  final Color surfaceSecondary;
  final Color surfaceSecondaryForeground;
  final Color surfaceTertiary;
  final Color surfaceTertiaryForeground;

  // Background ------------------------------------------------------------- //
  final Color background;
  final Color backgroundSecondary;
  final Color backgroundTertiary;
  final Color backgroundInverse;

  // ------------------------------------------------------------------------ //
  //                               Light Colors                               //
  // ------------------------------------------------------------------------ //

  /// Paleta de cores no modo claro.
  static const light = AppPalette(
    // Accent --------------------------------------------------------------- //
    accent: AppColors.primary,
    accentForeground: AppColors.primaryForeground,
    accentSoftForeground: AppColors.primary900,

    // Default -------------------------------------------------------------- //
    defaultColor: Color(0xFFEBEBEC),
    defaultForeground: AppColors.eclipse,

    // Success -------------------------------------------------------------- //
    success: Color(0xFF17C964),
    successForeground: AppColors.eclipse,

    // Warning -------------------------------------------------------------- //
    warning: Color(0xFFF5A524),
    warningForeground: AppColors.eclipse,

    // Danger --------------------------------------------------------------- //
    danger: Color(0xFFFF383C),
    dangerForeground: AppColors.snow,

    // Separator ------------------------------------------------------------ //
    separator: Color(0xFFE4E4E7),
    separatorSecondary: Color(0xFFD7D7D7),
    separatorTertiary: Color(0xFFCDCDCE),

    // Foreground ----------------------------------------------------------- //
    foreground: AppColors.eclipse,
    muted: AppColors.zinc600,
    segment: AppColors.eclipse,
    overlay: Color(0xFF18181B),

    // Field ---------------------------------------------------------------- //
    fieldBackground: AppColors.white,
    fieldForeground: AppColors.eclipse,
    fieldBorder: Color(0xFFDEDEE0),

    // Surface -------------------------------------------------------------- //
    surface: AppColors.white,
    surfaceForeground: AppColors.eclipse,
    surfaceSecondary: Color(0xFFEFEFF0),
    surfaceSecondaryForeground: AppColors.eclipse,
    surfaceTertiary: Color(0xFFEAEAEB),
    surfaceTertiaryForeground: AppColors.eclipse,

    // Background ----------------------------------------------------------- //
    background: Color(0xFFF5F5F5),
    backgroundSecondary: Color(0xFFEBEBEB),
    backgroundTertiary: Color(0xFFE1E1E1),
    backgroundInverse: AppColors.eclipse,
  );

  // ------------------------------------------------------------------------ //
  //                                Dark Colors                               //
  // ------------------------------------------------------------------------ //

  /// Paleta de cores pro modo escuro.
  static const dark = AppPalette(
    // Accent --------------------------------------------------------------- //
    accent: AppColors.primary,
    accentForeground: AppColors.primaryForeground,
    accentSoftForeground: AppColors.primary400,

    // Default -------------------------------------------------------------- //
    defaultColor: Color(0xFF27272A),
    defaultForeground: AppColors.snow,

    // Success -------------------------------------------------------------- //
    success: Color(0xFF17C964),
    successForeground: AppColors.eclipse,

    // Warning -------------------------------------------------------------- //
    warning: Color(0xFFF7B750),
    warningForeground: AppColors.eclipse,

    // Danger --------------------------------------------------------------- //
    danger: Color(0xFFDB3B3E),
    dangerForeground: AppColors.snow,

    // Separator ------------------------------------------------------------ //
    separator: Color(0xFF1A1A1D),
    separatorSecondary: Color(0xFF353538),
    separatorTertiary: Color(0xFF3C3C3F),

    // Foreground ----------------------------------------------------------- //
    foreground: AppColors.snow,
    muted: AppColors.zinc400,
    segment: AppColors.snow,
    overlay: Color(0xFFFCFCFC),

    // Field ---------------------------------------------------------------- //
    fieldBackground: AppColors.eclipse,
    fieldForeground: AppColors.snow,
    fieldBorder: Color(0xFF28282C),

    // Surface -------------------------------------------------------------- //
    surface: AppColors.eclipse,
    surfaceForeground: AppColors.snow,
    surfaceSecondary: Color(0xFF232325),
    surfaceSecondaryForeground: AppColors.snow,
    surfaceTertiary: Color(0xFF262728),
    surfaceTertiaryForeground: AppColors.snow,

    // Background ----------------------------------------------------------- //
    background: Color(0xFF060607),
    backgroundSecondary: Color(0xFF0C0C0E),
    backgroundTertiary: Color(0xFF131316),
    backgroundInverse: AppColors.snow,
  );

  // ------------------------------------------------------------------------ //
  //                             Theme Extensions                             //
  // ------------------------------------------------------------------------ //

  @override
  AppPalette copyWith() => this;

  @override
  ThemeExtension<AppPalette> lerp(
    covariant ThemeExtension<AppPalette>? other,
    double t,
  ) => other == null || t < 0.5 ? this : other;
}

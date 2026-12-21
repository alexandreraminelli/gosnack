// ignore_for_file: public_member_api_docs - Os nomes das cores são
// autodescritivas

import 'package:gosnack_client/core/theme/colors/color_scale.dart';
import 'package:material_ui/material_ui.dart';

/// Cores primitivas do aplicativo, usadas para construir o tema.
@immutable
abstract final class AppColors {
  // Base ------------------------------------------------------------------- //

  static const Color white = Colors.white;
  static const Color snow = Color(0xFFFCFCFC);
  static const Color black = Colors.black;
  static const Color eclipse = Color(0xFF18181B);

  // Transparências --------------------------------------------------------- //

  static const Color overlay = Color(0x4D000000);
  static const Color blackAlpha15 = Color(0x26111111);
  static const Color whiteAlpha15 = Color(0x26FFFFFF);

  // Primary ---------------------------------------------------------------- //

  static const Color primary50 = Color(0xFFFFF9ED);
  static const Color primary100 = Color(0xFFFFF2D4);
  static const Color primary200 = Color(0xFFFFE0A9);
  static const Color primary300 = Color(0xFFFFC972);
  static const Color primary400 = Color(0xFFFDA73A);
  static const Color primary500 = Color(0xFFFC8F1A);
  static const Color primary600 = Color(0xFFED7009);
  static const Color primary700 = Color(0xFFC4540A);
  static const Color primary800 = Color(0xFF9C4210);
  static const Color primary900 = Color(0xFF7D3811);

  static const ColorScale primaryScale = ColorScale([
    primary50,
    primary100,
    primary200,
    primary300,
    primary400,
    primary500,
    primary600,
    primary700,
    primary800,
    primary900,
  ]);

  static const Color primary = primary500;
  static const Color primaryForeground = black;

  // Zinc ------------------------------------------------------------------- //
  static const Color zinc50 = Color(0xFFFAFAFA);
  static const Color zinc100 = Color(0xFFF4F4F5);
  static const Color zinc200 = Color(0xFFE4E4E7);
  static const Color zinc300 = Color(0xFFD4D4D8);
  static const Color zinc400 = Color(0xFFA1A1AA);
  static const Color zinc500 = Color(0xFF71717A);
  static const Color zinc600 = Color(0xFF52525B);
  static const Color zinc700 = Color(0xFF3F3F46);
  static const Color zinc800 = Color(0xFF27272A);
  static const Color zinc900 = Color(0xFF18181B);

  static const ColorScale zincScale = ColorScale([
    zinc50,
    zinc100,
    zinc200,
    zinc300,
    zinc400,
    zinc500,
    zinc600,
    zinc700,
    zinc800,
    zinc900,
  ]);

  // Neutral ---------------------------------------------------------------- //
  static const Color neutral50 = Color(0xFFFAFAFA);
  static const Color neutral100 = Color(0xFFF5F5F5);
  static const Color neutral200 = Color(0xFFE5E5E5);
  static const Color neutral300 = Color(0xFFD4D4D4);
  static const Color neutral400 = Color(0xFFA3A3A3);
  static const Color neutral500 = Color(0xFF737373);
  static const Color neutral600 = Color(0xFF525252);
  static const Color neutral700 = Color(0xFF404040);
  static const Color neutral800 = Color(0xFF262626);
  static const Color neutral900 = Color(0xFF171717);
  static const Color neutral950 = Color(0xFF0A0A0A);
}

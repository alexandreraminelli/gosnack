// ignore_for_file: public_member_api_docs Nomes autodescritivos.

import 'package:material_ui/material_ui.dart';

/// Raio de borda do aplicativo.
abstract final class KRadius {
  // Values ----------------------------------------------------------------- //
  static const xs = 2.0;
  static const sm = 4.0;
  static const md = 6.0;
  static const lg = 8.0;
  static const xl = 12.0;
  static const xl2 = 16.0;
  static const xl25 = 20.0;
  static const xl3 = 24.0;
  static const xl4 = 32.0;
  static const full = 9999.0;

  static const double defaultRadius = xl25;

  // Border Radius Instances ------------------------------------------------ //
  static final circularXs = BorderRadius.circular(xs);
  static final circularSm = BorderRadius.circular(sm);
  static final circularMd = BorderRadius.circular(md);
  static final circularLg = BorderRadius.circular(lg);
  static final circularXl = BorderRadius.circular(xl);
  static final circularXl2 = BorderRadius.circular(xl2);
  static final circularXl25 = BorderRadius.circular(xl25);
  static final circularXl3 = BorderRadius.circular(xl3);
  static final circularXl4 = BorderRadius.circular(xl4);
  static final circularFull = BorderRadius.circular(full);

  static final circularDefault = BorderRadius.circular(defaultRadius);
}

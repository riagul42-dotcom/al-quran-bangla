import 'package:flutter/widgets.dart';
import 'package:flutter/services.dart';
import 'package:webview_flutter/webview_flutter.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setEnabledSystemUIMode(SystemUiMode.edgeToEdge);
  runApp(const QuranBanglaApp());
}

class QuranBanglaApp extends StatelessWidget {
  const QuranBanglaApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const Directionality(
      textDirection: TextDirection.ltr,
      child: QuranWebView(),
    );
  }
}

class QuranWebView extends StatefulWidget {
  const QuranWebView({super.key});

  @override
  State<QuranWebView> createState() => _QuranWebViewState();
}

class _QuranWebViewState extends State<QuranWebView> {
  late final WebViewController _controller;
  String _status = 'Loading...';
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFFF6F1E7))
      ..setNavigationDelegate(NavigationDelegate(
        onPageStarted: (_) => setState(() {
          _loading = true;
          _status = 'Loading...';
        }),
        onPageFinished: (_) async {
          try {
            final result = await _controller.runJavaScriptReturningResult(
              'document.readyState + "|" + document.body.innerText.length',
            );
            setState(() {
              _loading = false;
              _status = 'Loaded: $result';
            });
          } catch (e) {
            setState(() {
              _loading = false;
              _status = 'JS check failed: $e';
            });
          }
        },
        onWebResourceError: (error) => setState(() {
          _loading = false;
          _status = 'ERR ${error.errorCode}: ${error.description} ${error.url}';
        }),
        onHttpError: (error) => setState(() {
          _loading = false;
          _status = 'HTTP ${error.response?.statusCode} ${error.request?.uri}';
        }),
      ))
      ..loadFlutterAsset('assets/www/index.html');
  }

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        WebViewWidget(controller: _controller),
        if (_loading)
          const Positioned(
            top: 0,
            left: 0,
            right: 0,
            child: LinearProgressIndicator(),
          ),
        Positioned(
          left: 8,
          right: 8,
          bottom: 8,
          child: Container(
            padding: const EdgeInsets.all(8),
            color: const Color(0xCC000000),
            child: Text(
              _status,
              style: const TextStyle(color: Color(0xFFFFFFFF), fontSize: 12),
            ),
          ),
        ),
      ],
    );
  }
}

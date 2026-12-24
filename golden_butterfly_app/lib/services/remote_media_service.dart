import 'dart:convert';
import 'package:http/http.dart' as http;

/// Streams audios and full public-domain / original story JSONs from the server
/// instead of bundling heavy media inside the APK — keeping the APK <= 55 MB.
class RemoteMediaService {
  final Map<String, Map<String, dynamic>> _storyCache = {};

  Future<Map<String, dynamic>?> fetchStoryContent(String url) async {
    if (_storyCache.containsKey(url)) return _storyCache[url];
    try {
      final response = await http
          .get(Uri.parse(url))
          .timeout(const Duration(seconds: 8));
      if (response.statusCode == 200) {
        final decoded = jsonDecode(response.body) as Map<String, dynamic>;
        _storyCache[url] = decoded;
        return decoded;
      }
    } catch (_) {
      // Graceful fallback to embedded concise excerpt when offline.
    }
    return null;
  }
}

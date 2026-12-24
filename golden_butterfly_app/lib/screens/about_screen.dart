import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../data/curriculum_data.dart';
import '../theme/app_theme.dart';
import '../widgets/animated_butterfly.dart';

class AboutScreen extends StatelessWidget {
  const AboutScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('حول التطبيق')),
      body: ListView(
        padding: const EdgeInsets.all(18),
        children: [
          Container(
            padding: const EdgeInsets.all(22),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(24),
              gradient: const LinearGradient(colors: [Color(0xFF1D2A44), AppColors.navy]),
            ),
            child: const Column(
              children: [
                AnimatedButterfly(
                  assetPath: 'assets/images/c2_royal.webp',
                  width: 170,
                  height: 114,
                ),
                SizedBox(height: 10),
                Text(
                  'فراشة إنعام الذهبية',
                  style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: Color(0xFFFDF3D6)),
                ),
                SizedBox(height: 4),
                Text(
                  "Inaam's Golden Butterfly · v1.0.0",
                  style: TextStyle(color: AppColors.goldBright, fontSize: 13),
                ),
                SizedBox(height: 12),
                Text(
                  CurriculumData.creatorCredit,
                  style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.w800),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          const Card(
            child: Padding(
              padding: EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('عن صاحبة الفكرة', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                  SizedBox(height: 8),
                  Text(
                    'إنعام سعدي المكي معلمة لغة إنجليزية وكاتبة وصانعة محتوى تعليمي رقمي، حاصلة على بكالوريوس التربية في اللغة الإنجليزية من جامعة البصرة. بخبرة تزيد عن 8 سنوات ومكتبة تضم أكثر من 15 كتاباً وكراسة تفاعلية، صُمّم هذا التطبيق لمساعدة الطالبات العربيات على الطيران بثقة من B1 إلى C2.',
                    style: TextStyle(height: 1.7, color: AppColors.ink),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          const Card(
            child: Padding(
              padding: EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('الحجم والتقنية', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                  SizedBox(height: 8),
                  Text('• حجم ملف APK أقل من 55 ميجابايت بفضل ضغط WebP وبناء split-per-abi.'),
                  Text('• مجموع صور الفراشات والشرنقة والحديقة: 445 كيلوبايت + خط أميري 737 كيلوبايت.'),
                  Text('• الصوتيات والقصص الكاملة تُحمَّل مباشرة من السيرفر عند الطلب.'),
                  Text('• نسخة ويب كاملة لمستخدمات الآيفون عبر Safari (أضيفيها للشاشة الرئيسية).'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),
          ElevatedButton.icon(
            icon: const Icon(Icons.public),
            label: const Text('زيارة موقع المعلمة إنعام سعدي المكي'),
            onPressed: () async {
              final uri = Uri.parse(CurriculumData.websiteUrl);
              if (await canLaunchUrl(uri)) {
                await launchUrl(uri, mode: LaunchMode.externalApplication);
              }
            },
          ),
          const SizedBox(height: 10),
          OutlinedButton.icon(
            icon: const Icon(Icons.mail_outline),
            label: const Text('راسلينا: ${CurriculumData.contactEmail}'),
            onPressed: () async {
              final uri = Uri(
                scheme: 'mailto',
                path: CurriculumData.contactEmail,
                queryParameters: const {
                  'subject': 'تطبيق فراشة إنعام الذهبية',
                },
              );
              if (await canLaunchUrl(uri)) {
                await launchUrl(uri, mode: LaunchMode.externalApplication);
              }
            },
          ),
        ],
      ),
    );
  }
}

import { notFound } from "next/navigation";

const videos: Record<string, string> = {
  medina: "علاش المدن القديمة فالمغرب مبنية هاكا؟",
  atay: "علاش الأتاي المغربي كيتشرب ثلاث مرات؟",
  souk: "شنو كاين فسوق السبت اللي ما كاينش فالمول؟",
  hammam: "كيفاش كيخدم الحمام المغربي؟ الحقيقة اللي ما كتعرفهاش",
  sahara: "كيفاش كتعيش الحياة فالصحرا بلا ماء وبلا ظل؟",
};

export const instant = false;

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = videos[slug];

  if (!title) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 p-8 md:p-16" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-amber-900">{title}</h1>
        <div className="bg-black rounded-lg overflow-hidden aspect-video flex items-center justify-center">
          <p className="text-white">الفيديو قريباً هنا...</p>
        </div>
        <a href="/" className="inline-block mt-8 text-amber-700 hover:text-amber-900">العودة للرئيسية</a>
      </div>
    </main>
  );
}
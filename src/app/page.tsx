import Link from "next/link";

const videos = [
  { title: "علاش المدن القديمة فالمغرب مبنية هاكا؟", slug: "medina" },
  { title: "علاش الأتاي المغربي كيتشرب ثلاث مرات؟", slug: "atay" },
  { title: "شنو كاين فسوق السبت اللي ما كاينش فالمول؟", slug: "souk" },
  { title: "كيفاش كيخدم الحمام المغربي؟ الحقيقة اللي ما كتعرفهاش", slug: "hammam" },
  { title: "كيفاش كتعيش الحياة فالصحرا بلا ماء وبلا ظل؟", slug: "sahara" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 p-8 md:p-16" dir="rtl">
      <header className="max-w-4xl mx-auto mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-amber-900">Content Factory</h1>
        <p className="text-xl text-stone-600">
          اكتشف التراث المغربي من خلال وثائقياتنا المصنوعة بالذكاء الاصطناعي. قصص، تاريخ، وثقافة بطريقة جديدة.
        </p>
      </header>

      <section className="max-w-4xl mx-auto grid gap-8">
        <h2 className="text-2xl font-semibold text-amber-800 border-b border-amber-200 pb-2">أحدث الوثائقيات</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((video) => (
            <div key={video.slug} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow border border-stone-100">
              <h3 className="text-xl font-bold mb-4">{video.title}</h3>
              <Link href={`/video/${video.slug}`} className="text-amber-700 hover:text-amber-900 font-medium">
                شاهد الوثائقي ←
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
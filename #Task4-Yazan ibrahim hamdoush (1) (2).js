const database = {
  p1: {
    id: "p1",
    author: { name: "Mira", email: "mira@trendpulse.dev", verified: true },
    content: "Meet @sara at the hub #js #async",
    engagement: { likes: 12, shares: 2, comments: 4 },
    createdAt: "2026-04-01T09:00:00.000Z"
  },
  p2: {
    id: "p2",
    author: { name: "Rami", email: "invalid-email", verified: false },
    content: "Checkout #node tutorials",
    engagement: { likes: 3 },
    createdAt: "2026-04-02T11:30:00.000Z"
  }
};
//دمجت المنشور مع meta وطلعت اسم المؤلف وعدد المفاتيح
function describePostForUi(post) {
const result = Object.assign({}, post, { meta: { channel: "web" } });
  const authorName = result.author?.name; //حتى لو اسم الكاتب غير موجود مارح يأثر ع الكود
  const keysCount = Object.keys(result).length;

  return {
    title: result.id,
    authorName,
    keysCount
  };
}
//قراءة آمنة لقيم التفاعل، وحطيت 0 إذا أي قيمة غابت بحيث دوما يعطيني قيمة مايرجع undefined 
function getEngagementTotals(post) {
  return {
    likes: post.engagement?.likes ?? 0,
    shares: post.engagement?.shares ?? 0,
    comments: post.engagement?.comments ?? 0
  };
}
//حاكيّت Promise مع setTimeout، resolve إذا موجود، reject إذا غير موجود أي عملنا دالة ترجع Promise وننتظر شوي setTimeout  حيث ال resolve ترجع بيانات اذا id موجود وال reject ترجع خطأ اذا كان غير موجود
function fetchPostById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (database[id]) {
    resolve(Object.assign({}, database[id]));
      } else {reject("NOT_FOUND");
      }
    }, 30);
  });
}
//الجلب باستخدام async/await مع try/catch/finally
async function demoFetch() {
  try {
    const post = await fetchPostById("p1"); //انتظرنا ليرجع البيانات
  } catch (e) {  //اذا صار خطأ متل id غير موجود
    console.log(e);
  } finally {
    console.log("done"); // دائمًا تنفذ
  }
}
// تحقّقت من البريد وطلعت الهاشتاغات والإشارات
const emailOk = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
const hashTag = /#[\w؀-ۿ]+/g;
const mention = /@[\w]+/g;

function analyzePostText(post) {
  const emailValid = emailOk.test(post.author?.email ?? "");//فحص الايميل
  const tags = post.content?.match(hashTag) ?? [];//بيرجعلي الكلمات يلي فيها هاشتاغ واذا ما لاقى شي بيرجع مصفوفة فاضية
  const mentions = post.content?.match(mention) ?? [];

  return {
    emailValid,
    tags,
    mentions
  };
}
console.log("1"); //يشتغل اولا
setTimeout(() => console.log("2"), 0);//يشتغل أخيرا حتى لوكان زمن التأخير 0
Promise.resolve().then(() => console.log("3"));//يشتغل ثالثا
console.log("4");//يشتغل ثانيا
// ترتيب الطباعة المتوقع:
// 1, 4, 3, 2

// حولت ISO string لـ "YYYY-MM-DD
function formatIsoDateOnly(iso) {
  const d = new Date(iso);//حولنا النص لتاريخ
  const year = d.getFullYear();//السنة
  const month = String(d.getMonth() + 1).padStart(2, "0");//للشهر وحطينا +1 مشان يبلشيبلش من الاول وضفنا padStart مشان اذا كان مؤلف من رقم واحد يعملو كرقمين
  const day = String(d.getDate()).padStart(2,"0");//لليوم
  return `${year}-${month}-${day}`;
}//ارجاع التاريخ كاملا

// مؤقت تحديث يحسب 1، 2، 3 وبعدين يوقف
function startRefreshDemo(onTick) {
  let n = 0;
  const id = setInterval(() => { //دالة بتكرر كل 0.2ثانية 
    n++;
    onTick(n);
    if (n >= 3) clearInterval(id); //بنوقف المؤقت بعد 3,مرات
  }, 200);
}
// جلب المنشورات وحدة وحدة، عدّت البريد الصالح وجمّعت التواريخ، وحفظت أول معرف فشل
async function runTrendPulsePhase2() {
  const ids = ["p1", "p2"];//قائمة بالمنشورات يلي بدنا ياها
  let loaded = 0;
  let validEmails = 0;
  let invalidAuthorId = null;
  const datesFormatted = [];

  for (let id of ids) {
    try {
      const post = await fetchPostById(id);      // 
loaded++; //عدينا المنشورات الناجحة

      // تحقق من البريد والهاشتاغ والإشارات
      const analysis = analyzePostText(post);
      if (analysis.emailValid) {
        validEmails++;//اذا كان الايميل صحيح منزيد العداد
      } else if (!invalidAuthorId) {
        invalidAuthorId = post.id;              // أول معرف فشل
      }
      datesFormatted.push(formatIsoDateOnly(post.createdAt));//نحول التاريخ ونخزنه
    } catch (e) {
      // إذا المنشور غير موجود: فينا نتجاهل 
    }
  }

  return {
    loaded,
    validEmails,
    invalidAuthorId,
    datesFormatted
};
}
(async () => {
  const report = await runTrendPulsePhase2();
  console.log(report);
})();
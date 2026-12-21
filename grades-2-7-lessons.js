/* RafiqYar authored interactive curriculum, grades 2-7.
   Each lesson is original learning support, not a reproduction of official textbooks. */
(function(){
'use strict';
const L=(title,explain,practice,question,options,answer,why)=>({title,explain,practice,question,options,answer,why});
const S=(id,name,icon,description,lessons)=>({id,name,icon,description,lessons});
const G=(grade,subjects)=>({grade,subjects});
const DATA=[
G(2,[
S('fa','فارسی','📖','آموزش فارسی و درک متن',[
L('جمله و نشانه پایان','جمله از چند واژه ساخته می‌شود و یک پیام کامل دارد. در پایان جمله خبری نقطه می‌گذاریم؛ برای پرسش از علامت سؤال استفاده می‌کنیم.','با سه واژه «باران، بهار، باغ» یک جمله بساز.','کدام نشانه پایان پرسش می‌آید؟',['.','؟','!','،'],1,'برای پرسش از علامت سؤال استفاده می‌کنیم.')
]),
S('writing','نگارش','✍️','مهارت نوشتن، جمله‌سازی و بندنویسی',[
L('هم‌معنی و مخالف','واژه‌های هم‌معنی معنی نزدیک دارند؛ مانند شاد و خوشحال. واژه‌های مخالف معنی روبه‌رو دارند؛ مانند گرم و سرد.','برای «آرام» یک هم‌معنی و برای «بلند» یک مخالف پیدا کن.','مخالف واژه «روشن» کدام است؟',['تاریک','درخشان','نور','سفید'],0,'تاریک در برابر روشن قرار می‌گیرد.')
]),
S('math','ریاضی','🔢','عددها، جمع و تفریق و اندازه‌گیری',[
L('ارزش مکانی یکان و دهگان','در عدد دو رقمی، رقم سمت راست یکان و رقم سمت چپ دهگان است. در عدد ۴۷، چهار دهگان و هفت یکان داریم؛ یعنی ۴۰ و ۷.','عدد ۶۳ را با دهگان و یکان نشان بده.','در عدد ۵۸ رقم ۵ چه ارزشی دارد؟',['۵','۸','۵۰','۵۸۰'],2,'پنج در جایگاه دهگان است و ارزش آن پنجاه می‌شود.'),
L('جمع با انتقال','وقتی جمع یکان‌ها ۱۰ یا بیشتر شود، ده‌تایی کامل را به ستون دهگان می‌بریم. مثلاً ۲۷+۱۵: هفت و پنج می‌شود ۱۲؛ دو را می‌نویسیم و یک دهگان می‌بریم.','۲۸+۱۴ را با ستون یکان و دهگان حساب کن.','حاصل ۲۶+۱۷ کدام است؟',['۳۳','۴۳','۴۲','۴۴'],1,'۶+۷=۱۳؛ سه یکان و یک دهگان، و ۲+۱+۱ دهگان برابر ۴ دهگان است؛ پاسخ ۴۳.')
]),
S('science','علوم','🔬','مشاهده طبیعت و شناخت بدن و ماده',[
L('نیازهای گیاه','بیشتر گیاهان برای رشد به آب، نور، هوا و خاک مناسب نیاز دارند. ریشه آب را جذب می‌کند و برگ‌ها در ساخت غذای گیاه نقش دارند.','دو گلدان مشابه را یکی در نور و دیگری در تاریکی بگذار و تغییرشان را مشاهده کن.','کدام بخش گیاه معمولاً آب را از خاک می‌گیرد؟',['گل','ریشه','میوه','برگ'],1,'ریشه آب و مواد معدنی را از خاک جذب می‌کند.'),
L('حالت‌های ماده','مواد می‌توانند جامد، مایع یا گاز باشند. یخ جامد، آب مایع و بخار آب گاز است. گرما و سرما می‌توانند حالت بعضی مواد را تغییر دهند.','نمونه‌ای از هر سه حالت ماده در خانه پیدا کن.','بخار آب در کدام حالت ماده است؟',['جامد','مایع','گاز','سنگ'],2,'بخار آب در حالت گازی قرار دارد.')
]),
S('social','مطالعات اجتماعی','🌍','خانه، محله و همکاری با دیگران',[
L('قانون‌های زندگی در کلاس','قانون‌های ساده مانند رعایت نوبت، گوش دادن و مراقبت از وسایل، یادگیری و آرامش کلاس را بهتر می‌کنند.','سه قانون مفید برای کلاس خودت بنویس.','وقتی هم‌کلاسی صحبت می‌کند چه کاری درست است؟',['حرف او را قطع کنیم','با صدای بلند بخندیم','با دقت گوش بدهیم','از کلاس بیرون برویم'],2,'گوش دادن با احترام به دیگران کمک می‌کند همه یاد بگیرند.'),
L('نشانی و مسیر','برای پیدا کردن یک مکان از نشانه‌ها، نام خیابان‌ها و جهت‌ها کمک می‌گیریم. مسیر را می‌توان با گفتن نقطه شروع و چند نشانه توضیح داد.','مسیر خانه تا یک مکان آشنا را با دو نشانه توصیف کن.','کدام مورد برای توضیح مسیر مفیدتر است؟',['رنگ لباس','نام خیابان و نشانه‌ها','غذای مورد علاقه','صدای تلویزیون'],1,'نام خیابان‌ها و نشانه‌های ثابت به پیدا کردن مسیر کمک می‌کنند.')
]),
S('en','آشنایی با انگلیسی','🔤','واژه‌های پایه و عبارت‌های روزمره',[
L('سلام و معرفی','در انگلیسی برای سلام می‌گوییم Hello یا Hi. برای گفتن نام خود می‌توانیم بگوییم My name is … .','نام خودت را با الگوی My name is … بگو.','معنی Hello چیست؟',['خداحافظ','سلام','کتاب','شب'],1,'Hello یعنی سلام.'),
L('عددهای یک تا پنج','عددهای انگلیسی از یک تا پنج این‌ها هستند: one, two, three, four, five. با شمردن وسایل می‌توانی آن‌ها را تمرین کنی.','پنج مداد را یکی‌یکی بشمار و نام انگلیسی‌شان را بگو.','عدد three چند است؟',['۱','۲','۳','۴'],2,'Three یعنی سه.')
])
]),
G(3,[
S('fa','فارسی','📖','آموزش فارسی و درک متن',[
L('موضوع اصلی متن','برای پیدا کردن موضوع اصلی، به جمله‌های مهم متن توجه می‌کنیم و می‌پرسیم متن بیشتر درباره چیست. جزئیات به فهم موضوع کمک می‌کنند.','یک بند کوتاه بخوان و موضوع آن را در یک جمله بنویس.','موضوع اصلی متن معمولاً نشان می‌دهد متن درباره چیست؟',['رنگ کاغذ','موضوعی که بیشتر درباره آن صحبت شده','تعداد حروف','نام چاپخانه'],1,'موضوع اصلی همان چیزی است که متن بیشتر درباره آن توضیح می‌دهد.')
]),
S('writing','نگارش','✍️','مهارت نوشتن، جمله‌سازی و بندنویسی',[
L('گسترش جمله','با افزودن زمان، مکان یا چگونگی می‌توان جمله ساده را کامل‌تر کرد؛ مانند «پرنده پرید» و «پرنده کوچک صبح در آسمان پرید».','جمله «دانش‌آموز خواند» را با دو جزئیات گسترش بده.','کدام جمله اطلاعات بیشتری دارد؟',['باران آمد.','باران آرام صبحگاهی بر باغ بارید.','آمد.','باغ.'],1,'جمله دوم زمان، چگونگی و مکان را روشن‌تر می‌کند.')
]),
S('math','ریاضی','➗','ضرب، تقسیم و کسرهای ساده',[
L('ضرب به‌عنوان جمع تکراری','ضرب راه کوتاه جمع کردن گروه‌های برابر است. سه گروه چهارتایی یعنی ۴+۴+۴ که برابر ۱۲ و به صورت ۳×۴ نوشته می‌شود.','چهار بشقاب با دو سیب را به شکل جمع و ضرب بنویس.','۳×۵ برابر چند است؟',['۸','۱۰','۱۵','۲۰'],2,'سه گروه پنج‌تایی برابر پانزده است.'),
L('کسر نصف و ربع','کسر بخشی از یک کل برابر است. اگر چیزی را به دو قسمت برابر تقسیم کنیم، هر قسمت نصف است؛ یک قسمت از چهار قسمت برابر، ربع نام دارد.','یک شکل بکش و آن را به چهار قسمت برابر تقسیم کن.','یک قسمت از چهار قسمت برابر چه نام دارد؟',['نصف','ربع','سه‌چهارم','یک‌پنجم'],1,'یک قسمت از چهار قسمت برابر، یک‌چهارم یا ربع است.')
]),
S('science','علوم','🧪','جانوران، نیرو و مواد پیرامون',[
L('گروه‌های جانوران','جانوران ویژگی‌های گوناگون دارند. برخی مهره‌دار و دارای ستون مهره‌اند و برخی بی‌مهره‌اند. ماهی، پرنده و پستاندار از گروه‌های مهره‌داران هستند.','سه جانور نام ببر و آن‌ها را بر اساس داشتن ستون مهره دسته‌بندی کن.','کدام جانور مهره‌دار است؟',['کرم خاکی','پروانه','گربه','حلزون'],2,'گربه ستون مهره دارد و مهره‌دار است.'),
L('نیرو و حرکت','نیرو می‌تواند جسم را به حرکت درآورد، متوقف کند یا جهت حرکتش را تغییر دهد. هل دادن و کشیدن دو نمونه وارد کردن نیرو هستند.','با یک توپ، هل دادن آرام و محکم را مقایسه کن.','هل دادن توپ چه اثری می‌تواند داشته باشد؟',['فقط رنگش را عوض کند','آن را به حرکت درآورد','آن را به آب تبدیل کند','جرمش را ناپدید کند'],1,'نیرو می‌تواند جسم را به حرکت درآورد.')
]),
S('social','مطالعات اجتماعی','🧭','نقشه، نیازها و همکاری اجتماعی',[
L('خواندن نقشه ساده','نقشه، تصویر کوچک‌شده یک مکان از بالا است. راهنما معنی نشانه‌ها را نشان می‌دهد و جهت شمال به پیدا کردن مسیر کمک می‌کند.','برای اتاق خود یک نقشه ساده با سه نشانه بکش.','راهنمای نقشه چه چیزی را نشان می‌دهد؟',['معنی نشانه‌ها','سن نقشه‌کش','هوای فردا','قیمت کاغذ'],0,'راهنما توضیح می‌دهد هر نشانه روی نقشه چه معنایی دارد.'),
L('نیاز و خواسته','نیاز چیزی است که برای زندگی و سلامت لازم داریم؛ مانند آب و غذا. خواسته چیزی است که دوست داریم داشته باشیم اما همیشه ضروری نیست.','سه نیاز و سه خواسته را در دفترت جدا کن.','کدام مورد یک نیاز اساسی است؟',['آب آشامیدنی','بازی رایانه‌ای تازه','اسباب‌بازی گران','لباس تجملی'],0,'آب سالم برای زنده ماندن و سلامت ضروری است.')
]),
S('en','انگلیسی','🔤','واژه‌ها و جمله‌های کوتاه',[
L('ضمیرهای I و You','I یعنی من و You یعنی تو یا شما. در جمله I am a student می‌گوییم من دانش‌آموز هستم.','دو جمله کوتاه با I و You بساز.','معنی I کدام است؟',['تو','من','او','آن‌ها'],1,'I یعنی من.'),
L('رنگ‌ها','چند رنگ پرکاربرد: red قرمز، blue آبی، green سبز و yellow زرد. می‌توانی رنگ وسایل اطرافت را به انگلیسی نام ببری.','چهار وسیله را انتخاب کن و رنگ آن‌ها را انگلیسی بگو.','معنی green چیست؟',['قرمز','آبی','سبز','زرد'],2,'Green یعنی سبز.')
])
]),
G(4,[
S('fa','فارسی','📖','آموزش فارسی و درک متن',[
L('واژه‌های هم‌خانواده','واژه‌های هم‌خانواده ریشه یا بخش مشترک دارند و از نظر معنی به هم مربوط‌اند؛ مانند دانش، دانشمند و دانشگاه.','برای واژه «آموزش» دو واژه هم‌خانواده پیدا کن.','کدام واژه با «دانش» هم‌خانواده است؟',['دانشمند','باران','پنجره','دویدن'],0,'دانشمند از همان خانواده واژه دانش است.')
]),
S('writing','نگارش','✍️','مهارت نوشتن، جمله‌سازی و بندنویسی',[
L('بند منسجم','بند خوب چند جمله مرتبط دارد. جمله نخست موضوع را معرفی می‌کند و جمله‌های بعدی آن را توضیح می‌دهند؛ جمله‌ها باید به یک موضوع مربوط باشند.','درباره یک روز بارانی چهار جمله مرتبط بنویس.','کدام ویژگی به بند منسجم کمک می‌کند؟',['جمله‌های بی‌ارتباط','تکرار یک واژه','ارتباط جمله‌ها با موضوع','نداشتن موضوع'],2,'همه جمله‌ها باید به موضوع اصلی بند مربوط باشند.')
]),
S('math','ریاضی','📐','تقسیم، کسر و محیط',[
L('تقسیم با باقی‌مانده','در تقسیم، مقدار را به گروه‌های برابر پخش می‌کنیم. گاهی چیزی باقی می‌ماند؛ باقی‌مانده باید از مقسوم‌علیه کوچک‌تر باشد.','۱۷ مهره را بین ۵ نفر به طور برابر تقسیم کن.','۱۷ تقسیم بر ۵ چند می‌شود و چند باقی می‌ماند؟',['۲ باقیمانده ۷','۳ باقیمانده ۲','۴ باقیمانده ۱','۵ بدون باقی‌مانده'],1,'۵×۳=۱۵ و دو مهره باقی می‌ماند.'),
L('محیط مستطیل','محیط اندازه دور یک شکل است. در مستطیل دو طول برابر و دو عرض برابر داریم؛ پس محیط برابر دو برابر مجموع طول و عرض است.','محیط مستطیلی با طول ۶ و عرض ۳ سانتی‌متر را حساب کن.','محیط مستطیل با طول ۵ و عرض ۲ چند است؟',['۷','۱۰','۱۴','۲۰'],2,'۵+۲+۵+۲ برابر ۱۴ سانتی‌متر است.')
]),
S('science','علوم','⚗️','انرژی، مخلوط و چرخه آب',[
L('شکل‌های انرژی','انرژی به شکل‌های گوناگون مانند نور، گرما، صدا و حرکت دیده می‌شود. لامپ انرژی الکتریکی را به نور و مقداری گرما تبدیل می‌کند.','سه وسیله خانه را نام ببر و شکل انرژی آن‌ها را بنویس.','لامپ روشن بیشتر چه انرژی‌هایی تولید می‌کند؟',['نور و گرما','خاک و آب','صدا و خاک','باد و غذا'],0,'لامپ نور می‌دهد و بخشی از انرژی نیز به گرما تبدیل می‌شود.'),
L('چرخه آب','آب با گرمای خورشید تبخیر می‌شود، بخار در هوای سردتر به قطره تبدیل و ابر تشکیل می‌دهد؛ سپس بارش به زمین بازمی‌گردد.','سه مرحله چرخه آب را به ترتیب در دفترت رسم کن.','تبدیل بخار آب به قطره‌های ریز چه نام دارد؟',['تبخیر','میعان','ذوب','انجماد'],1,'در میعان، بخار سرد می‌شود و به قطره‌های مایع تبدیل می‌شود.')
]),
S('social','مطالعات اجتماعی','🏛️','ایران، منابع و زندگی جمعی',[
L('منابع طبیعی و حفاظت','آب، خاک، جنگل و منابع معدنی از منابع طبیعی‌اند. استفاده درست و جلوگیری از آلودگی کمک می‌کند این منابع برای نسل‌های آینده باقی بمانند.','برای صرفه‌جویی در آب سه راهکار بنویس.','کدام کار به حفاظت از منابع کمک می‌کند؟',['باز گذاشتن شیر آب','ریختن زباله در رودخانه','کاشت و نگهداری درخت','سوزاندن زباله در جنگل'],2,'نگهداری درختان به سلامت خاک، هوا و زیستگاه‌ها کمک می‌کند.'),
L('جهت‌های اصلی','چهار جهت اصلی شمال، جنوب، شرق و غرب هستند. روی نقشه معمولاً شمال در بالای صفحه قرار می‌گیرد، مگر آنکه جهت‌نما چیز دیگری نشان دهد.','جهت‌های اصلی را روی یک نقشه کوچک مشخص کن.','اگر شمال بالای نقشه باشد، شرق معمولاً کدام سمت است؟',['چپ','راست','پایین','بالا'],1,'در نقشه معمولی با شمال رو به بالا، شرق سمت راست است.')
]),
S('en','انگلیسی','🔤','فعل be و واژه‌های مدرسه',[
L('فعل am و is','برای معرفی، از am با I و از is با he، she و it استفاده می‌کنیم؛ مانند I am happy و She is kind.','جای خالی را با am یا is پر کن: He … my friend.','کدام جمله درست است؟',['I is ready.','She am happy.','He is tall.','They is here.'],2,'برای he از is استفاده می‌کنیم.'),
L('وسایل کلاس','book یعنی کتاب، pencil یعنی مداد، ruler یعنی خط‌کش و bag یعنی کیف. با این واژه‌ها می‌توان جمله ساده ساخت.','چهار وسیله کلاس را به انگلیسی نام ببر.','معنی ruler چیست؟',['کیف','خط‌کش','کتاب','مداد'],1,'Ruler یعنی خط‌کش.')
])
]),
G(5,[
S('fa','فارسی','📖','آموزش فارسی و درک متن',[
L('خلاصه‌نویسی','در خلاصه‌نویسی، نکته‌های اصلی را با جمله‌های کوتاه و زبان خودمان می‌نویسیم و از جزئیات کم‌اهمیت می‌گذریم.','یک متن کوتاه را در سه جمله خلاصه کن.','کدام کار در خلاصه‌نویسی درست‌تر است؟',['کپی همه متن','نوشتن نکته‌های اصلی با زبان خود','افزودن موضوع بی‌ربط','حذف پیام اصلی'],1,'خلاصه باید پیام و نکته‌های اصلی را نگه دارد.')
]),
S('writing','نگارش','✍️','مهارت نوشتن، جمله‌سازی و بندنویسی',[
L('نهاد و گزاره','در جمله، نهاد کسی یا چیزی است که درباره‌اش خبر می‌دهیم و گزاره خبری است که درباره نهاد گفته می‌شود؛ مانند «پرنده آواز می‌خواند».','نهاد و گزاره جمله «دانش‌آموزان کتاب می‌خوانند» را مشخص کن.','در جمله «باران بارید»، نهاد کدام است؟',['بارید','باران','جمله','هیچ‌کدام'],1,'درباره باران خبر داده شده است؛ پس نهاد باران است.')
]),
S('math','ریاضی','📊','اعشار، درصد مقدماتی و مساحت',[
L('عددهای اعشاری','عدد اعشاری بخشی از یک واحد را نشان می‌دهد. در ۳٫۴ رقم ۳ بخش صحیح و ۴ رقم دهم است؛ یعنی سه واحد و چهار دهم.','عدد ۲٫۷ را با کلمات بخوان و روی محور نشان بده.','در عدد ۵٫۶ رقم ۶ چه ارزشی دارد؟',['شش واحد','شش دهم','شش صدگان','شش هزارم'],1,'رقم نخست پس از ممیز در جایگاه دهم است.'),
L('مساحت مستطیل','مساحت مقدار سطح داخل شکل است. برای مستطیل، طول را در عرض ضرب می‌کنیم؛ واحد مساحت مانند سانتی‌متر مربع است.','مساحت مستطیل ۷ در ۴ سانتی‌متر را پیدا کن.','مساحت مستطیل با طول ۶ و عرض ۳ چند است؟',['۹','۱۲','۱۸','۲۴'],2,'۶×۳ برابر ۱۸ سانتی‌متر مربع است.')
]),
S('science','علوم','🧬','بدن انسان، ماده و زمین',[
L('دستگاه گوارش','دستگاه گوارش غذا را خرد و به مواد ساده‌تر تبدیل می‌کند تا بدن بتواند مواد لازم را جذب کند. دهان، معده و روده‌ها در این فرایند نقش دارند.','مسیر حرکت غذا را از دهان تا روده‌ها با چند جمله توضیح بده.','بخش اصلی جذب بسیاری از مواد غذایی کدام است؟',['مری','روده باریک','دهان','نای'],1,'بخش زیادی از جذب مواد غذایی در روده باریک انجام می‌شود.'),
L('تغییرهای فیزیکی و شیمیایی','در تغییر فیزیکی، جنس ماده عوض نمی‌شود؛ مانند خرد شدن کاغذ. در تغییر شیمیایی ماده تازه‌ای پدید می‌آید؛ مانند زنگ زدن آهن.','دو نمونه از هر نوع تغییر در خانه پیدا کن.','زنگ زدن آهن چه نوع تغییری است؟',['فیزیکی','شیمیایی','فقط تغییر اندازه','تغییر مکان'],1,'زنگ آهن ماده‌ای تازه است؛ پس تغییر شیمیایی رخ داده است.')
]),
S('social','مطالعات اجتماعی','🗺️','جمعیت، محیط و مسئولیت اجتماعی',[
L('جمعیت و پراکندگی','جمعیت تعداد افرادی است که در یک مکان زندگی می‌کنند. آب‌وهوا، شغل، آب و امکانات می‌توانند بر محل زندگی و پراکندگی جمعیت اثر بگذارند.','دو دلیل برای پرجمعیت بودن بعضی شهرها بنویس.','کدام عامل می‌تواند در جذب جمعیت اثر داشته باشد؟',['دسترسی به شغل','رنگ جلد کتاب','اندازه کفش','نام خیابان'],0,'فرصت‌های شغلی می‌توانند مردم را به یک منطقه جذب کنند.'),
L('همکاری و مسئولیت','جامعه با همکاری افراد بهتر کار می‌کند. رعایت قانون، احترام به حقوق دیگران و مشارکت در کارهای گروهی از مسئولیت‌های شهروندی‌اند.','یک نمونه از مسئولیت خودت در خانه یا مدرسه بنویس.','کدام رفتار نمونه مسئولیت‌پذیری است؟',['نادیده گرفتن قانون','کمک در کار گروهی','خراب کردن وسایل عمومی','قطع صحبت دیگران'],1,'کمک و مشارکت، نمونه‌ای از مسئولیت‌پذیری است.')
]),
S('en','انگلیسی','🔤','حال ساده و پرسش‌های کوتاه',[
L('حال ساده برای عادت‌ها','برای عادت‌ها و کارهای همیشگی از حال ساده استفاده می‌کنیم. با I و you فعل ساده می‌آید؛ با he و she معمولاً به فعل s اضافه می‌شود.','یک عادت روزانه خودت را با I بنویس.','کدام جمله درست است؟',['She play tennis.','He plays tennis.','I plays tennis.','They plays tennis.'],1,'برای he در حال ساده معمولاً به فعل s اضافه می‌شود.'),
L('پرسش با do','برای سؤال درباره عادت‌ها با I، you، we و they از Do استفاده می‌کنیم؛ مانند Do you like music? پاسخ کوتاه Yes, I do یا No, I don’t است.','یک پرسش با Do you …? بساز و پاسخ بده.','کدام گزینه پرسش درست است؟',['You do like tea?','Do you like tea?','Does you like tea?','Do likes you tea?'],1,'ساختار پرسش با you به صورت Do + فاعل + فعل ساده است.')
])
]),
G(6,[
S('fa','فارسی','📖','آموزش فارسی و درک متن',[
L('تشبیه','تشبیه، همانند کردن چیزی به چیز دیگر به دلیل داشتن ویژگی مشترک است؛ مانند «صورتش مثل ماه روشن بود». واژه‌هایی چون مثل و مانند نشانه تشبیه‌اند.','یک تشبیه درباره آسمان یا دریا بنویس.','در عبارت «دلش مانند دریا بزرگ بود» چه آرایه‌ای دیده می‌شود؟',['تشبیه','تضاد','تکرار','پرسش'],0,'دل به دریا مانند شده و ویژگی بزرگی برجسته شده است.')
]),
S('writing','نگارش','✍️','مهارت نوشتن، جمله‌سازی و بندنویسی',[
L('گزارش‌نویسی','گزارش، رویداد یا مشاهده را روشن و منظم بیان می‌کند. گزارش خوب زمان، مکان، موضوع و اطلاعات مهم را دارد و نظر شخصی را از واقعیت جدا می‌کند.','از یک آزمایش ساده، گزارش کوتاهی با زمان و نتیجه بنویس.','کدام مورد در گزارش دقیق اهمیت دارد؟',['اطلاعات روشن و قابل بررسی','شایعه','حذف زمان و موضوع','اغراق'],0,'گزارش باید بر اطلاعات روشن و قابل بررسی تکیه کند.')
]),
S('math','ریاضی','📐','اعداد صحیح، نسبت و هندسه',[
L('اعداد مثبت و منفی','اعداد مثبت از صفر بزرگ‌تر و اعداد منفی از صفر کوچک‌ترند. روی محور اعداد، هرچه به راست برویم مقدار بیشتر می‌شود.','دمای ۳- و ۲+ را روی محور مشخص و مقایسه کن.','کدام عدد بزرگ‌تر است؟',['۵-','۲-','۰','همه برابرند'],2,'صفر از هر عدد منفی بزرگ‌تر است.'),
L('نسبت','نسبت مقایسه دو مقدار است. اگر در یک گروه ۲ دختر و ۳ پسر باشد، نسبت دختران به پسران ۲ به ۳ است.','در یک جعبه ۴ مهره قرمز و ۶ آبی است؛ نسبت قرمز به آبی را بنویس.','نسبت ۳ به ۵ چگونه نوشته می‌شود؟',['۳+۵','۳:۵','۳×۵','۵−۳'],1,'نسبت را می‌توان با دونقطه به شکل ۳:۵ نوشت.')
]),
S('science','علوم','🧪','سلول، نیرو و انرژی',[
L('سلول واحد زنده','سلول کوچک‌ترین واحد سازنده بسیاری از جانداران است. بعضی جانداران یک‌سلولی‌اند و بدن جانداران بزرگ‌تر از سلول‌های فراوان ساخته شده است.','چند بخش اصلی یک سلول ساده را در شکل مشخص کن.','سلول چه جایگاهی در بدن جانداران دارد؟',['واحد سازنده و بنیادی','نوعی سنگ','یک سیاره','نوعی انرژی'],0,'سلول واحد بنیادی ساختار جانداران است.'),
L('سرعت و حرکت','سرعت نشان می‌دهد جسم در مدت معین چه مسافتی می‌پیماید. اگر دو جسم در زمان برابر مسافت متفاوتی طی کنند، جسمی که مسافت بیشتری رفته سرعت بیشتری دارد.','مسافت ۱۰۰ متر در ۲۰ ثانیه را با مسافت ۱۰۰ متر در ۲۵ ثانیه مقایسه کن.','برای مسافت برابر، کدام زمان نشان‌دهنده سرعت بیشتر است؟',['زمان بیشتر','زمان کمتر','زمان نامعلوم','زمان هیچ اثری ندارد'],1,'پیمودن مسافت برابر در زمان کمتر یعنی سرعت بیشتر.')
]),
S('social','مطالعات اجتماعی','🏙️','نقشه، تاریخ و زندگی اقتصادی',[
L('مقیاس نقشه','مقیاس نشان می‌دهد فاصله روی نقشه با فاصله واقعی چه نسبتی دارد. اگر هر یک سانتی‌متر روی نقشه برابر یک کیلومتر باشد، پنج سانتی‌متر برابر پنج کیلومتر است.','با یک مقیاس فرضی، فاصله دو نقطه روی نقشه را به فاصله واقعی تبدیل کن.','اگر ۱ سانتی‌متر برابر ۲ کیلومتر باشد، ۳ سانتی‌متر چند کیلومتر است؟',['۲','۳','۵','۶'],3,'سه برابر دو کیلومتر برابر شش کیلومتر است.'),
L('نیازها و فعالیت اقتصادی','تولید کالا و ارائه خدمات برای پاسخ به نیازهای مردم انجام می‌شود. کشاورزی، صنعت و خدمات از فعالیت‌های اقتصادی‌اند و به یکدیگر وابسته‌اند.','برای تهیه نان، دو فعالیت اقتصادی مرتبط را نام ببر.','نانوا در کدام بخش فعالیت اقتصادی کار می‌کند؟',['خدمات و تولید نان','معدن‌کاری','ماهیگیری','جنگلداری'],0,'نانوا با تولید و عرضه نان به نیاز مردم پاسخ می‌دهد.')
]),
S('en','انگلیسی','🔤','حال استمراری و زمان',[
L('حال استمراری','برای کاری که همین حالا در جریان است از am/is/are + فعل ing استفاده می‌کنیم؛ مانند She is reading.','یک جمله درباره کاری که همین حالا انجام می‌دهی بساز.','کدام جمله حال استمراری است؟',['He reads every day.','They are playing now.','I went home.','She likes milk.'],1,'ساختار are + playing نشان‌دهنده کاری در حال انجام است.'),
L('روزها و ساعت','روزهای هفته در انگلیسی با Monday آغاز می‌شود و Sunday روز پایانی هفته در بسیاری از تقویم‌هاست. برای پرسیدن ساعت می‌گوییم What time is it?','روزهای هفته را به انگلیسی به ترتیب تمرین کن.','معنی Tuesday چیست؟',['دوشنبه','سه‌شنبه','پنجشنبه','شنبه'],1,'Tuesday یعنی سه‌شنبه.')
])
]),
G(7,[
S('fa','فارسی','📖','آموزش فارسی و درک متن',[
L('معنی واژه در بافت','معنی یک واژه را باید با توجه به جمله و متن فهمید؛ یک واژه ممکن است در موقعیت‌های مختلف معنی‌های متفاوت داشته باشد.','واژه «شیر» را در دو جمله با دو معنی متفاوت به کار ببر.','برای فهم معنی درست یک واژه، چه چیزی مهم است؟',['فقط تعداد حروف','بافت و جمله پیرامون','رنگ صفحه','اندازه قلم'],1,'جمله و بافت به تعیین معنی درست واژه کمک می‌کند.')
]),
S('writing','نگارش','✍️','مهارت نوشتن، جمله‌سازی و بندنویسی',[
L('فعل و زمان آن','فعل انجام کار یا روی دادن حالت را نشان می‌دهد و زمان آن می‌تواند گذشته، حال یا آینده باشد. شناخت فعل به فهم ترتیب رویدادها کمک می‌کند.','در یک بند کوتاه، فعل‌ها را پیدا و زمان آن‌ها را مشخص کن.','در جمله «فردا به کتابخانه خواهم رفت» فعل چه زمانی را نشان می‌دهد؟',['گذشته','حال','آینده','بدون زمان'],2,'«خواهم رفت» انجام کار در آینده را نشان می‌دهد.')
]),
S('math','ریاضی','📐','عددهای گویا، جبر و هندسه',[
L('عددهای گویا','عدد گویا را می‌توان به صورت کسر دو عدد صحیح نوشت، به شرط آنکه مخرج صفر نباشد. عددهای صحیح و بسیاری از اعشارهای پایان‌پذیر گویا هستند.','عدد ۰٫۷۵ را به کسر ساده تبدیل کن.','کدام عدد گویا نیست؟',['۱/۲','۳','۰٫۲۵','عدد پی'],3,'عدد پی را نمی‌توان به صورت کسر دو عدد صحیح دقیق نوشت؛ گنگ است.'),
L('عبارت جبری','در جبر، حرف می‌تواند نماینده عددی نامعلوم یا متغیر باشد. عبارت ۳x یعنی سه برابر x؛ اگر x=۴ باشد، مقدار آن ۱۲ است.','اگر a=۵ باشد، مقدار ۲a+۳ را پیدا کن.','اگر x=۲ باشد، مقدار ۴x−۱ چند است؟',['۵','۷','۸','۹'],1,'۴×۲−۱ برابر ۷ است.')
]),
S('science','علوم','🧬','ساختار ماده، سلول و زمین',[
L('اتم و مولکول','ماده از ذره‌های بسیار کوچکی ساخته شده است. اتم واحد سازنده عنصرهاست و مولکول از پیوند دو یا چند اتم تشکیل می‌شود.','برای آب و اکسیژن، تفاوت عنصر و ترکیب را با کمک معلم بررسی کن.','مولکول آب از چه اتم‌هایی ساخته شده است؟',['هیدروژن و اکسیژن','آهن و مس','کربن و طلا','سدیم و نقره'],0,'هر مولکول آب از دو اتم هیدروژن و یک اتم اکسیژن تشکیل می‌شود.'),
L('صفحات زمین‌ساختی','سنگ‌کره زمین از صفحه‌های بزرگی تشکیل شده که بسیار آهسته حرکت می‌کنند. برخورد یا لغزش این صفحه‌ها می‌تواند در شکل‌گیری کوه‌ها و زمین‌لرزه‌ها نقش داشته باشد.','با نقشه صفحه‌های زمین‌ساختی آشنا شو و یک نمونه مرز صفحه را پیدا کن.','حرکت صفحه‌های زمین‌ساختی ممکن است باعث چه پدیده‌ای شود؟',['زمین‌لرزه','تغییر فصل روزانه','تولید نور خورشید','چرخش ماه به دور زمین'],0,'حرکت و برهم‌کنش صفحه‌ها از عوامل مهم زمین‌لرزه‌هاست.')
]),
S('social','مطالعات اجتماعی','🌐','جمعیت، حقوق و تاریخ',[
L('حقوق و مسئولیت شهروندی','هر فرد در جامعه حقوقی مانند امنیت و آموزش دارد و در برابر دیگران مسئولیت‌هایی مانند رعایت قانون و احترام به حقوق مردم بر عهده می‌گیرد.','یک حق و یک مسئولیت دانش‌آموز را مثال بزن.','کدام مورد نمونه مسئولیت شهروندی است؟',['رعایت حقوق دیگران','آسیب به اموال عمومی','نادیده گرفتن قانون','محروم کردن دیگران از حقشان'],0,'احترام به حقوق دیگران از مسئولیت‌های شهروندی است.'),
L('منبع تاریخی','برای شناخت گذشته از منابعی مانند نوشته‌ها، اشیا، بناها و روایت‌ها استفاده می‌کنیم. مقایسه چند منبع به بررسی اعتبار اطلاعات کمک می‌کند.','یک بنای تاریخی محل زندگی‌ات را انتخاب و دو پرسش درباره گذشته آن بنویس.','کدام مورد می‌تواند منبع تاریخی باشد؟',['سند و کتیبه قدیمی','پیش‌بینی فردا','تبلیغ تازه','حدس بدون مدرک'],0,'سند و کتیبه می‌توانند اطلاعاتی درباره گذشته ارائه کنند.')
]),
S('en','انگلیسی','🔤','گذشته ساده و مقایسه صفت',[
L('گذشته ساده','برای بیان کاری که در گذشته تمام شده از گذشته ساده استفاده می‌کنیم. بسیاری از فعل‌ها با افزودن ed ساخته می‌شوند؛ مانند play و played، اما برخی بی‌قاعده‌اند.','سه کار دیروزت را با فعل گذشته انگلیسی بنویس.','گذشته فعل watch کدام است؟',['watching','watches','watched','watch'],2,'برای فعل باقاعده watch، به پایان آن ed اضافه می‌شود.'),
L('صفت تفضیلی','برای مقایسه دو چیز از صفت تفضیلی استفاده می‌کنیم؛ مانند taller یعنی بلندتر. در بسیاری از صفت‌های کوتاه، er اضافه می‌شود و than برای مقایسه می‌آید.','دو وسیله را با صفت کوتاه انگلیسی مقایسه کن.','کدام جمله درست است؟',['Ali is tall than Reza.','Ali is taller than Reza.','Ali taller Reza.','Ali is tallest than Reza.'],1,'ساختار مقایسه taller than است.')
])
]),
G(8,[]),
G(9,[])
];
// Official chapter titles are intentionally empty until matched against the exact 1405-1406 textbook edition.\nconst OFFICIAL_CHAPTERS={};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=g=>'ryCurriculumG'+g+'CompletedV1';
const read=g=>{try{const current=localStorage.getItem(key(g));if(current!==null)return new Set(JSON.parse(current)||[]);if(g===1){const legacy=JSON.parse(localStorage.getItem('ryGrade1Completed')||'[]'),mapped=new Set();legacy.forEach(v=>{const [bi,li]=String(v).split(':').map(Number),sid=GRADE1_SUBJECT_IDS[bi];if(sid&&Number.isInteger(li))mapped.add(sid+':'+li);});if(mapped.size)localStorage.setItem(key(1),JSON.stringify([...mapped]));return mapped;}return new Set();}catch(_){return new Set();}};
const save=(g,set)=>{try{localStorage.setItem(key(g),JSON.stringify([...set]));}catch(_){}};
const GRADE1_SUBJECT_IDS=['fa','writing','math','world_supplement','quran','art_supplement','movement_supplement'];
function registerGradeOne(books){
 if(DATA.some(x=>x.grade===1)||!Array.isArray(books))return;
 const subjects=books.map((book,index)=>S(GRADE1_SUBJECT_IDS[index]||('grade1_extra_'+index),book.name,book.icon,book.desc+' · آموزش تکمیلی تألیفی رفیق‌یار',book.lessons.map(row=>L(row[0],row[1],row[2],row[3],row[4],row[6],row[7]))));
 DATA.unshift(G(1,subjects));
}
const state={grade:2,subject:null,lesson:null,answerMode:'with',selectedOfficialBook:null};
const root=document.getElementById('ryOnlineClassesPage');
if(!root)return;
const list=root.querySelector('#ryGradeBookList'),modal=root.querySelector('#ryGradeModal');
function progress(g){const done=read(g).size,total=DATA.find(x=>x.grade===g).subjects.reduce((n,s)=>n+s.lessons.length,0);return {done,total,percent:total?Math.round(done/total*100):0};}
function lastSubject(g){try{const id=localStorage.getItem('ry-curriculum-last-'+g);return DATA.find(x=>x.grade===g)?.subjects.find(s=>s.id===id)||null;}catch(_){return null;}}
function open(g){state.grade=g;state.subject=null;state.lesson=null;state.selectedOfficialBook=null;const p=progress(g),subjects=DATA.find(x=>x.grade===g).subjects;list.dataset.grade=String(g);list.innerHTML='<div class="ry-curriculum-home"><div class="ry-curriculum-intro"><span>🎓 آموزش تعاملی تألیفی رفیق‌یار</span><h3>کتاب‌ها و درس‌های پایه '+['','اول','دوم','سوم','چهارم','پنجم','ششم','هفتم','هشتم','نهم'][g]+'</h3><p>درس کوتاه، تمرین پیشنهادی، آزمون چهارگزینه‌ای و ثبت پیشرفت. این محتوا آموزشی و تألیفی است و جایگزین کتاب رسمی مدرسه نیست.</p><div class="ry-curriculum-progress"><b>پیشرفت تو</b><span>'+p.done+' از '+p.total+' درس · '+p.percent+'٪</span><div><i style="width:'+p.percent+'%"></i></div></div></div><label class="ry-curriculum-search-wrap"><span>🔎</span><input type="search" id="ryCurriculumSubjectSearch" placeholder="جست‌وجوی کتاب یا درس…" aria-label="جست‌وجوی کتاب یا درس" autocomplete="off"></label><div class="ry-curriculum-subjects" id="ryCurriculumSubjects">'+subjects.map(s=>{const d=s.lessons.filter((_,i)=>read(g).has(s.id+':'+i)).length;return '<button type="button" class="ry-curriculum-subject" data-c-subject="'+s.id+'"><span>'+s.icon+'</span><b>'+esc(s.name)+'</b><small>'+d+' از '+s.lessons.length+' درس تکمیل‌شده</small><i>›</i></button>';}).join('')+'</div><p class="ry-curriculum-no-results" hidden>کتابی با این نام پیدا نشد.</p></div>';const recent=lastSubject(g);if(recent){const b=document.createElement('button');b.type='button';b.className='ry-curriculum-continue';b.dataset.cSubject=recent.id;b.textContent='▶ ادامه مطالعه: '+recent.name;list.querySelector('.ry-curriculum-search-wrap').after(b);}if(!subjects.length){const empty=document.createElement('p');empty.className='ry-curriculum-empty';empty.textContent='محتوای آموزشی این پایه هنوز آماده نشده است. فهرست کتاب‌ها و درس‌ها باید پس از تطبیق رسمی تکمیل شود.';list.querySelector('#ryCurriculumSubjects').appendChild(empty);}modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';loadGradeOfflineBooks(g);}
async function loadOfficialBookIndex(g){
 const host=list.querySelector('.ry-curriculum-home');if(!host)return;
 const section=document.createElement('section');section.className='ry-official-book-index';
 const heading=document.createElement('h4');heading.textContent='فهرست کتاب‌های درسی این پایه';
 const note=document.createElement('p');note.textContent='کتاب‌های ثبت‌شده این پایه نمایش داده می‌شوند. موارد در انتظار بررسی هنوز تأیید نهایی رسمی یا PDF متصل‌شده ندارند.';
 const status=document.createElement('p');status.textContent='در حال دریافت فهرست کتاب‌ها…';
 section.append(heading,note,status);host.appendChild(section);
 try{
  const {data,error}=await supabaseClient.from('ry_curriculum_books').select('subject_id,official_title,status,is_official_verified,sort_order').eq('grade_id',g).eq('curriculum_year','1405-1406').order('sort_order');
  if(error)throw error;
  status.remove();
  if(!data||!data.length){const empty=document.createElement('p');empty.textContent='هنوز کتاب تأییدشده‌ای برای این پایه در رفیق‌یار منتشر نشده است؛ برای دیدن نسخه‌های رسمی به پایگاه کتاب‌های درسی آموزش‌وپرورش مراجعه کن.';const official=document.createElement('a');official.href='https://chap.oerp.ir';official.target='_blank';official.rel='noopener';official.textContent='ورود به پایگاه رسمی کتاب‌های درسی';official.style.cssText='display:inline-block;margin:8px 0;padding:10px 14px;border-radius:10px;background:#5146c8;color:#fff;text-decoration:none';section.append(empty,official);return;}
  const grid=document.createElement('div');grid.className='ry-official-book-grid';
  data.forEach(book=>{
   const card=document.createElement('button');card.type='button';card.className='ry-official-book-card ry-official-book-select';
   const title=document.createElement('b');title.textContent=book.official_title;
   const stateLabel=document.createElement('small');
   stateLabel.textContent=(book.is_official_verified&&book.status==='published'?'تأییدشده · ':'در انتظار تطبیق نهایی · ')+'لمس برای ورود به پایگاه رسمی و جست‌وجوی عنوان کتاب';
   card.append(title,stateLabel);
   card.addEventListener('click',()=>{
    const officialUrl='https://chap.oerp.ir/';
    try{
     if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(book.official_title||'');
    }catch(_){}
    const opened=window.open(officialUrl,'_blank','noopener');
    if(!opened)window.location.href=officialUrl;
   });
   grid.appendChild(card);
  });
  section.appendChild(grid);
 }catch(err){status.textContent='فهرست کتاب‌ها فعلاً دریافت نشد: '+(err.message||err);}
}

function dbSubjectId(id){const gradeOneMap={fa:'fa_read',writing:'fa_write',world_supplement:'world',art_supplement:'art',movement_supplement:'movement'};if(state.grade===1&&gradeOneMap[id])return gradeOneMap[id];return id==='en'?'english':id;}
function openCurriculumOfflineDb(){
 return new Promise((resolve,reject)=>{const req=indexedDB.open('rafighyar-offline-books',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('pdfs'))req.result.createObjectStore('pdfs',{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
}
async function getCurriculumOfflineBooks(grade){
 const db=await openCurriculumOfflineDb();
 return new Promise((resolve,reject)=>{const req=db.transaction('pdfs','readonly').objectStore('pdfs').getAll();req.onsuccess=()=>resolve((req.result||[]).filter(x=>x.grade===Number(grade)));req.onerror=()=>reject(req.error);});
}
async function saveCurriculumOfflinePdf(blob,grade,name){
 const file=new File([blob],name.toLowerCase().endsWith('.pdf')?name:name+'.pdf',{type:'application/pdf'});
 if(file.size<8||file.size>100*1024*1024)throw new Error('حجم فایل PDF معتبر نیست یا از ۱۰۰ مگابایت بیشتر است.');
 if(await file.slice(0,5).text()!=='%PDF-')throw new Error('فایل دریافت‌شده PDF معتبر نیست.');
 if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();const free=(e.quota||0)-(e.usage||0);if(free&&file.size>free-1024*1024)throw new Error('فضای خالی دستگاه برای ذخیره این کتاب کافی نیست.');if(navigator.storage.persist){try{await navigator.storage.persist();}catch(_){}}}
 const db=await openCurriculumOfflineDb(),item={id:'g'+grade+'-'+Date.now()+'-'+Math.random().toString(36).slice(2),grade:Number(grade),name:file.name,size:file.size,blob:file,savedAt:Date.now()};
 await new Promise((resolve,reject)=>{const tx=db.transaction('pdfs','readwrite');tx.objectStore('pdfs').put(item);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
}
async function loadGradeOfflineBooks(grade){
 const host=list.querySelector('.ry-curriculum-home');if(!host)return;
 host.querySelector('.ry-curriculum-offline-books')?.remove();
 const section=document.createElement('section');section.className='ry-curriculum-offline-books';
 const heading=document.createElement('h4');heading.textContent='کتاب‌های ذخیره‌شده برای مطالعه آفلاین';
 const body=document.createElement('div');body.textContent='در حال بررسی حافظه دستگاه…';section.append(heading,body);host.appendChild(section);
 try{
  const books=await getCurriculumOfflineBooks(grade);body.replaceChildren();
  if(!books.length){body.textContent='هنوز کتابی برای این پایه روی این دستگاه ذخیره نشده است.';return;}
  books.forEach(item=>{const row=document.createElement('div');row.className='ry-official-book-card';const name=document.createElement('b');name.textContent=item.name;const size=document.createElement('small');size.textContent=(item.size/1048576).toFixed(1)+' مگابایت · ذخیره‌شده روی دستگاه';const open=document.createElement('button');open.type='button';open.dataset.ryOfflineOpen=item.id;open.textContent='مطالعه آفلاین';const del=document.createElement('button');del.type='button';del.dataset.ryOfflineDelete=item.id;del.textContent='حذف';row.append(name,size,open,del);body.appendChild(row);});
 }catch(err){body.textContent='حافظه آفلاین در دسترس نیست: '+(err.message||err);}
}
async function openCurriculumOfflineReader(id){
 const db=await openCurriculumOfflineDb(),item=await new Promise((resolve,reject)=>{const req=db.transaction('pdfs','readonly').objectStore('pdfs').get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
 if(!item)return;
 list.querySelector('#ryCurriculumOfflineReader')?.remove();
 const wrap=document.createElement('div');wrap.id='ryCurriculumOfflineReader';wrap.className='ry-pdf-reader';
 const bar=document.createElement('div');bar.className='ry-reader-toolbar';const title=document.createElement('b');title.textContent=item.name;const close=document.createElement('button');close.type='button';close.dataset.ryOfflineClose='1';close.textContent='بستن مطالعه';bar.append(title,close);
 const frame=document.createElement('iframe');frame.title='مطالعه آفلاین کتاب';frame.src=URL.createObjectURL(item.blob);wrap.append(bar,frame);list.appendChild(wrap);
}
async function deleteCurriculumOfflineBook(id){
 const db=await openCurriculumOfflineDb();await new Promise((resolve,reject)=>{const tx=db.transaction('pdfs','readwrite');tx.objectStore('pdfs').delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
}
async function findOfficialBook(grade,subjectId){
 const {data,error}=await supabaseClient.from('ry_curriculum_books').select('id,official_title,status,is_official_verified').eq('grade_id',grade).eq('subject_id',dbSubjectId(subjectId)).eq('curriculum_year','1405-1406').maybeSingle();
 if(error)throw error;return data;
}
function subject(id){
 state.subject=id;state.lesson=null;try{localStorage.setItem('ry-curriculum-last-'+state.grade,id);}catch(_){}
 const s=DATA.find(x=>x.grade===state.grade).subjects.find(x=>x.id===id);
 const done=read(state.grade);
 const actions=[
 ['book','📘','کتاب درسی رسمی','مطالعه کتاب داخل رفیق‌یار و نگهداری نسخه دانلودشده'],
 ['chapters','📚','فصل‌ها و درس‌ها','فهرست منظم فصل‌ها و درس‌های این کتاب'],
 ['samples','📝','نمونه‌سؤال‌ها','سؤال‌های درس‌به‌درس همراه پاسخ تشریحی'],
 ['worksheets','📄','کاربرگ‌های تمرینی','تمرین‌های تکمیلی برای چاپ یا حل در برنامه'],
 ['exams','🎓','آزمون‌های فصل و امتحان','آزمون جمع‌بندی برای سنجش یادگیری'],
 ['tutor','🤖','پرسش از یارآموز','پرسیدن سؤال درباره همین درس']
 ];
 list.innerHTML='<button type="button" class="ry-g1-back" data-c-home>← بازگشت به انتخاب پایه</button><section class="ry-subject-hub"><div class="ry-subject-head"><span>'+s.icon+'</span><div><h3>'+esc(state.selectedOfficialBook?state.selectedOfficialBook.official_title:s.name)+'</h3><p>پایه '+['','اول','دوم','سوم','چهارم','پنجم','ششم','هفتم','هشتم','نهم'][state.grade]+' · '+(state.selectedOfficialBook?'امکانات کتاب انتخاب‌شده':'آموزش تکمیلی و تعاملی رفیق‌یار')+'</p><small>محتوای تألیفی رفیق‌یار از کتاب رسمی جدا نگه داشته می‌شود.</small><small>'+done.size+' فعالیت آموزشی تکمیل‌شده</small></div></div><h4>از این بخش چه کاری می‌خواهی انجام بدهی؟</h4><div class="ry-subject-actions">'+actions.map(a=>'<button type="button" class="ry-subject-action" data-c-action="'+a[0]+'"><span>'+a[1]+'</span><b>'+a[2]+'</b><small>'+a[3]+'</small><i>‹</i></button>').join('')+'</div></section>';
}
async function subjectAction(action){
 const s=DATA.find(x=>x.grade===state.grade).subjects.find(x=>x.id===state.subject);
 if(action==='chapters'){
  list.innerHTML='<button type="button" class="ry-g1-back" data-c-subject>← بازگشت به امکانات کتاب</button><h3 class="ry-g1-book-title">📚 فصل‌ها و درس‌های '+esc(s.name)+'</h3><p class="ry-g1-intro">فقط فصل‌ها و درس‌هایی نمایش داده می‌شوند که با نسخه رسمی ۱۴۰۵–۱۴۰۶ تطبیق و تأیید شده باشند.</p><div class="ry-official-book-card" id="ryOfficialChapterList">در حال بررسی فهرست رسمی…</div>';
  try{
   const book=await findOfficialBook(state.grade,s.id),box=list.querySelector('#ryOfficialChapterList');
   if(!book){box.textContent='مشخصات این کتاب هنوز در فهرست رفیق‌یار ثبت نشده است. فصل‌ها و درس‌ها پس از ثبت و تطبیق با نسخه رسمی نمایش داده می‌شوند؛ بارگذاری PDF شرط نمایش فهرست نیست.';const official=document.createElement('a');official.href='https://chap.oerp.ir';official.target='_blank';official.rel='noopener';official.textContent='مشاهده کتاب در پایگاه رسمی سازمان پژوهش';box.appendChild(official);return;}
   const {data:chapters,error}=await supabaseClient.from('ry_curriculum_chapters').select('id,chapter_no,title,sort_order').eq('book_id',book.id).eq('status','published').eq('is_official_verified',true).order('sort_order');
   if(error)throw error;
   if(!chapters||!chapters.length){box.textContent='فهرست فصل‌ها و درس‌های این کتاب هنوز در رفیق‌یار ثبت و تأیید نشده است. PDF کتاب جداگانه بارگذاری می‌شود و برای نمایش فهرست فصل‌ها شرط نیست.';const official=document.createElement('a');official.href='https://chap.oerp.ir';official.target='_blank';official.rel='noopener';official.textContent='مشاهده کتاب و فهرست رسمی در پایگاه سازمان پژوهش';box.appendChild(official);return;}
   const {data:lessons,error:lessonError}=await supabaseClient.from('ry_curriculum_lessons').select('chapter_id,lesson_no,title,sort_order').in('chapter_id',chapters.map(x=>x.id)).eq('status','published').eq('is_official_verified',true).order('sort_order');
   if(lessonError)throw lessonError;
   box.replaceChildren();
   chapters.forEach(ch=>{
    const card=document.createElement('section');card.className='ry-chapter';
    const h=document.createElement('h4');h.textContent='فصل '+ch.chapter_no+' · '+ch.title;card.appendChild(h);
    (lessons||[]).filter(l=>l.chapter_id===ch.id).forEach(l=>{const p=document.createElement('p');p.textContent='درس '+l.lesson_no+' · '+l.title;card.appendChild(p);});
    box.appendChild(card);
   });
  }catch(err){const box=list.querySelector('#ryOfficialChapterList');if(box)box.textContent='دریافت فهرست فصل‌ها انجام نشد: '+(err.message||err);}
  return;
 }
 if(action==='samples'||action==='exams'||action==='worksheets'){
  state.activeAction=action;
  const title=action==='samples'?'نمونه‌سؤال‌های '+s.name:action==='exams'?'آزمون‌های جمع‌بندی '+s.name:'کاربرگ‌های تمرینی '+s.name;
  list.innerHTML='<button type="button" class="ry-g1-back" data-c-subject>← بازگشت به امکانات کتاب</button><h3 class="ry-g1-book-title">📝 '+title+'</h3><p class="ry-g1-intro"><b>تمرین تکمیلی تألیفی رفیق‌یار</b> · این پرسش‌ها از متن کتاب رسمی استخراج نشده‌اند و جایگزین تمرین‌های کتاب درسی نیستند. نسخه رسمی پس از تطبیق جداگانه منتشر می‌شود.</p><div class="ry-answer-mode"><button type="button" data-answer-mode="with" aria-label="نمایش پاسخ و توضیح" class="'+(state.answerMode==='with'?'active':'')+'"><span>با جواب و توضیح</span></button><button type="button" data-answer-mode="without" aria-label="نمایش بدون جواب" class="'+(state.answerMode==='without'?'active':'')+'"><span>بدون جواب</span></button></div><div class="ry-sample-list">'+s.lessons.map((l,i)=>'<section class="ry-sample-card"><b>'+(i+1)+'. '+esc(l.title)+'</b><p>'+esc(l.question)+'</p><div class="ry-g1-options">'+l.options.map((o,j)=>'<button type="button" data-sample="'+i+'" data-sample-answer="'+j+'">'+String.fromCharCode(1575+j)+') '+esc(o)+'</button>').join('')+'</div><div class="ry-g1-feedback" id="rySampleFeedback'+i+'"></div></section>').join('')+'</div>';
  return;
 }
 if(action==='book'){
  list.innerHTML='<button type="button" class="ry-g1-back" data-c-subject>← بازگشت به امکانات کتاب</button><h3 class="ry-g1-book-title">📘 کتاب '+esc(s.name)+'</h3><div class="ry-official-book-card" id="ryOfficialBookViewer">در حال بررسی کتاب منتشرشده…</div>';
  try{
   const book=await findOfficialBook(state.grade,s.id),box=list.querySelector('#ryOfficialBookViewer');
   if(!book||book.status!=='published'||!book.is_official_verified){box.replaceChildren();const msg=document.createElement('p');msg.textContent='نسخه PDF این کتاب هنوز در کتابخانه رفیق‌یار منتشر نشده است. برای مطالعه رایگان نسخه رسمی، عنوان کتاب در پایگاه آموزش‌وپرورش جست‌وجو می‌شود.';const official=document.createElement('a');official.href='https://chap.sch.ir/';official.target='_blank';official.rel='noopener';official.textContent='باز کردن پایگاه رسمی کتاب‌های درسی';official.style.cssText='display:inline-block;margin:8px 0;padding:10px 14px;border-radius:10px;background:#5146c8;color:#fff;text-decoration:none';const copy=document.createElement('button');copy.type='button';copy.textContent='کپی نام کتاب برای جست‌وجو';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(book?.official_title||s.name);copy.textContent='نام کتاب کپی شد';}catch(_){copy.textContent='کپی خودکار در این مرورگر ممکن نیست';}});box.append(msg,official,copy);return;}
   const {data:file,error}=await supabaseClient.from('ry_curriculum_files').select('storage_bucket,storage_path,title,file_size_bytes,page_count').eq('book_id',book.id).eq('file_kind','official_book_pdf').eq('status','published').maybeSingle();
   if(error)throw error;
   if(!file||!file.storage_path){box.replaceChildren();const msg=document.createElement('p');msg.textContent='عنوان این کتاب در فهرست رسمی پایه اول تأیید شده است؛ اما PDF آن هنوز در رفیق‌یار بارگذاری و بررسی نشده است.';const official=document.createElement('a');official.href='https://chap.oerp.ir';official.target='_blank';official.rel='noopener';official.textContent='دریافت نسخه رسمی از پایگاه کتاب‌های درسی سازمان پژوهش';official.style.cssText='display:inline-block;margin:8px 0;padding:10px 14px;border-radius:10px;background:#5146c8;color:#fff;text-decoration:none';box.append(msg,official);return;}
   const {data:signed,error:signedError}=await supabaseClient.storage.from(file.storage_bucket).createSignedUrl(file.storage_path,3600);
   if(signedError)throw signedError;
   box.replaceChildren();
   const heading=document.createElement('b');heading.textContent=file.title||book.official_title;
   const info=document.createElement('p');info.textContent=(file.page_count?file.page_count+' صفحه':'')+(file.file_size_bytes?' · '+(file.file_size_bytes/1048576).toFixed(1)+' مگابایت':'');
   const frame=document.createElement('iframe');frame.title='مطالعه کتاب درسی در رفیق‌یار';frame.src=signed.signedUrl;frame.style.cssText='width:100%;height:70vh;border:0;border-radius:12px';
   const link=document.createElement('a');link.href=signed.signedUrl;link.target='_blank';link.rel='noopener';link.textContent='باز کردن یا دریافت PDF';
   const saveButton=document.createElement('button');saveButton.type='button';saveButton.textContent='ذخیره برای مطالعه آفلاین';
   const saveStatus=document.createElement('small');saveStatus.textContent='پس از ذخیره، کتاب از بخش کتاب‌های آفلاین همین پایه در دسترس خواهد بود.';
   saveButton.addEventListener('click',async()=>{saveButton.disabled=true;saveStatus.textContent='در حال دریافت و ذخیره کتاب…';try{const response=await fetch(signed.signedUrl);if(!response.ok)throw new Error('دریافت PDF ناموفق بود.');const blob=await response.blob();await saveCurriculumOfflinePdf(blob,state.grade,file.title||book.official_title);saveStatus.textContent='کتاب روی این دستگاه ذخیره شد و بدون اینترنت قابل مطالعه است.';await loadGradeOfflineBooks(state.grade);}catch(err){saveStatus.textContent='ذخیره آفلاین انجام نشد: '+(err.message||err);}finally{saveButton.disabled=false;}});
   box.append(heading,info,frame,link,saveButton,saveStatus);
  }catch(err){const box=list.querySelector('#ryOfficialBookViewer');if(box)box.textContent='باز کردن کتاب انجام نشد: '+(err.message||err);}
  return;
 }
 if(action==='tutor'){
  const tutor=root.querySelector('[data-ry-tutor],#ryTutorPanel,#ryTutorQuestion');
  if(tutor){tutor.scrollIntoView({behavior:'smooth',block:'center'});return;}
  list.innerHTML='<button type="button" class="ry-g1-back" data-c-subject>← بازگشت به امکانات کتاب</button><p>بخش یارآموز از پنل گفت‌وگوی آموزشی قابل دسترسی است. ابتدا سؤال خود را در پنل یارآموز وارد کن.</p>';return;
 }
}
function lesson(index){state.lesson=index;const s=DATA.find(x=>x.grade===state.grade).subjects.find(x=>x.id===state.subject),l=s.lessons[index],done=read(state.grade).has(s.id+':'+index);list.innerHTML='<button type="button" class="ry-g1-back" data-c-subject>← بازگشت به درس‌ها</button><article class="ry-g1-lesson-content"><span class="ry-g1-kicker">پایه '+['','اول','دوم','سوم','چهارم','پنجم','ششم','هفتم'][state.grade]+' · '+esc(s.name)+'</span><h3>'+esc(l.title)+'</h3><p>'+esc(l.explain)+'</p><div class="ry-g1-practice"><b>🎯 تمرین پیشنهادی</b><p>'+esc(l.practice)+'</p></div><section class="ry-g1-quiz"><b>🧠 آزمون کوتاه</b><p>'+esc(l.question)+'</p><div class="ry-g1-options">'+l.options.map((o,i)=>'<button type="button" data-c-answer="'+i+'" '+(done?'disabled':'')+'>'+String.fromCharCode(1575+i)+') '+esc(o)+'</button>').join('')+'</div><div class="ry-g1-feedback" id="ryCurriculumFeedback" aria-live="polite">'+(done?'✓ این درس قبلاً با پاسخ درست تکمیل شده است.':'')+'</div></section><button type="button" class="ry-g1-complete" data-c-mark '+(done?'disabled':'')+'>علامت‌گذاری درس به‌عنوان تکمیل‌شده</button></article>';if(done)list.querySelector('[data-c-mark]').textContent='✓ درس تکمیل شده است';}
list.addEventListener('input',e=>{if(e.target.id!=='ryCurriculumSubjectSearch')return;const q=e.target.value.trim().toLocaleLowerCase('fa');let shown=0;list.querySelectorAll('#ryCurriculumSubjects [data-c-subject]').forEach(card=>{const match=(card.textContent||'').toLocaleLowerCase('fa').includes(q);card.hidden=!match;if(match)shown++;});const empty=list.querySelector('.ry-curriculum-no-results');if(empty)empty.hidden=shown>0;});
list.addEventListener('click',async e=>{const offlineOpen=e.target.closest('[data-ry-offline-open]');if(offlineOpen){await openCurriculumOfflineReader(offlineOpen.dataset.ryOfflineOpen);return;}const offlineDelete=e.target.closest('[data-ry-offline-delete]');if(offlineDelete){await deleteCurriculumOfflineBook(offlineDelete.dataset.ryOfflineDelete);await loadGradeOfflineBooks(state.grade);return;}if(e.target.closest('[data-ry-offline-close]')){const frame=list.querySelector('#ryCurriculumOfflineReader iframe');if(frame&&frame.src.startsWith('blob:'))URL.revokeObjectURL(frame.src);list.querySelector('#ryCurriculumOfflineReader')?.remove();return;}const action=e.target.closest('[data-c-action]');if(action){subjectAction(action.dataset.cAction);return;}const mode=e.target.closest('[data-answer-mode]');if(mode){state.answerMode=mode.dataset.answerMode;subjectAction(state.activeAction);return;}const sample=e.target.closest('[data-sample-answer]');if(sample){const i=Number(sample.dataset.sample),j=Number(sample.dataset.sampleAnswer),l=DATA.find(x=>x.grade===state.grade).subjects.find(x=>x.id===state.subject).lessons[i],fb=list.querySelector('#rySampleFeedback'+i);if(state.answerMode==='without'){list.querySelectorAll('[data-sample="'+i+'"]').forEach(b=>{b.disabled=true;b.classList.toggle('selected',Number(b.dataset.sampleAnswer)===j);});fb.textContent='پاسخ شما ثبت شد. در این نسخه، پاسخ صحیح نمایش داده نمی‌شود.';}else{list.querySelectorAll('[data-sample="'+i+'"]').forEach(b=>{b.disabled=true;b.classList.toggle('correct',Number(b.dataset.sampleAnswer)===l.answer);b.classList.toggle('wrong',Number(b.dataset.sampleAnswer)===j&&j!==l.answer);});fb.textContent=j===l.answer?'آفرین! پاسخ درست است. '+l.why:'پاسخ درست: '+l.options[l.answer]+'. '+l.why;}return;}const sub=e.target.closest('[data-c-subject]');if(sub){if(sub.dataset.cSubject)subject(sub.dataset.cSubject);else subject(state.subject);return;}if(e.target.closest('[data-c-home]')){open(state.grade);return;}const ls=e.target.closest('[data-c-lesson]');if(ls){lesson(Number(ls.dataset.cLesson));return;}const ans=e.target.closest('[data-c-answer]');if(ans){const s=DATA.find(x=>x.grade===state.grade).subjects.find(x=>x.id===state.subject),l=s.lessons[state.lesson],chosen=Number(ans.dataset.cAnswer),fb=list.querySelector('#ryCurriculumFeedback');list.querySelectorAll('[data-c-answer]').forEach(b=>{b.disabled=true;b.classList.toggle('correct',Number(b.dataset.cAnswer)===l.answer);b.classList.toggle('wrong',Number(b.dataset.cAnswer)===chosen&&chosen!==l.answer);});if(chosen===l.answer){const set=read(state.grade);set.add(s.id+':'+state.lesson);save(state.grade,set);fb.textContent='آفرین! پاسخ درست است. '+l.why+' حالا درس را تکمیل کن.';}else{fb.textContent='این بار درست نبود. پاسخ صحیح: '+l.options[l.answer]+'. '+l.why+' می‌توانی درس را دوباره باز کنی و مرور کنی.';}return;}if(e.target.closest('[data-c-mark]')){const s=DATA.find(x=>x.grade===state.grade).subjects.find(x=>x.id===state.subject),l=s.lessons[state.lesson],set=read(state.grade),id=s.id+':'+state.lesson;if(!set.has(id)){list.querySelector('#ryCurriculumFeedback').textContent='برای ثبت تکمیل، ابتدا به پرسش این درس پاسخ درست بده.';return;}subject(state.subject);return;}});
window.RY_GRADE_CURRICULUM={open,registerGradeOne,grades:()=>DATA.map(x=>({grade:x.grade,subjects:x.subjects.length,lessons:x.subjects.reduce((n,s)=>n+s.lessons.length,0)}))};
})();
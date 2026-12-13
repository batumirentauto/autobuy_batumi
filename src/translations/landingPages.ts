import { Lang } from './index'

export const LANDING_SLUGS = [
  'vykup-bityh-avto',
  'vykup-kreditnyh-avto',
  'vykup-inostrannyh-nomerov',
  'vykup-gibridov',
  'srochnaya-prodazha-avto',
] as const

export type LandingSlug = (typeof LANDING_SLUGS)[number]

export type QuizConditionKey = 'good' | 'needs_repair' | 'accident' | 'pledged'

export interface LandingPageTranslation {
  navLabel: string
  seo: {
    title: string
    description: string
    keywords: string[]
  }
  hero: {
    badge: string
    h1: string
    h1Accent: string
    subtitle: string
    bullets: Array<{
      title: string
      desc: string
    }>
  }
  scenarios: {
    badge: string
    title: string
    desc: string
    items: Array<{
      tag: string
      title: string
      desc: string
    }>
  }
  faq: {
    title: string
    items: Array<{
      q: string
      a: string
    }>
  }
}

export interface LandingPageConfig {
  slug: LandingSlug
  defaultCondition: QuizConditionKey
  translations: Record<Lang, LandingPageTranslation>
}

export const landingPagesData: Record<LandingSlug, LandingPageConfig> = {
  'vykup-bityh-avto': {
    slug: 'vykup-bityh-avto',
    defaultCondition: 'accident',
    translations: {
      ru: {
        navLabel: 'Выкуп битых и аварийных авто',
        seo: {
          title: 'Выкуп битых и аварийных авто в Батуми — бесплатный эвакуатор | SellPoint',
          description:
            'Срочный выкуп битых, аварийных и не на ходу автомобилей в Батуми за 2 часа. Бесплатный эвакуатор, выезд мастера со сканером, расчет наличными USD/GEL или USDT.',
          keywords: [
            'выкуп битых авто батуми',
            'продать битую машину батуми',
            'выкуп авто после дтп батуми',
            'продать авто не на ходу батуми',
            'срочный выкуп аварийных авто грузия',
          ],
        },
        hero: {
          badge: 'Батуми • Бесплатный эвакуатор',
          h1: 'Выкуп битых и аварийных авто в Батуми.',
          h1Accent: 'Заберем сами за 2 часа.',
          subtitle:
            'Покупаем автомобили после ДТП, с поврежденным кузовом, сработавшими подушками, неисправным двигателем или АКПП. Оцениваем по оптовой себестоимости запчастей нашего СТО CheckPoint.',
          bullets: [
            {
              title: 'Бесплатный эвакуатор',
              desc: 'Если авто не на ходу — пришлем свой эвакуатор по Батуми за наш счет',
            },
            {
              title: 'Выезд мастера со сканером',
              desc: 'Оценим автомобиль прямо на месте стоянки или в сервисе за 20 минут',
            },
            {
              title: 'Оценка без занижения',
              desc: 'Считаем ремонт по себестоимости нашего СТО CheckPoint, а не по ценам дилера',
            },
            {
              title: 'Деньги сразу и снятие с учета',
              desc: 'Выплата наличными USD/GEL или USDT и переоформление в Service Agency',
            },
          ],
        },
        scenarios: {
          badge: 'Какие повреждения выкупаем',
          title: 'Не вкладывайте тысячи долларов в ремонт перед продажей',
          desc: 'Восстановление авто после ДТП в Батуми часто затягивается на месяцы и редко окупается при продаже. Мы заберем машину в текущем состоянии в день обращения.',
          items: [
            {
              tag: 'После ДТП',
              title: 'Кузовные повреждения и геометрия',
              desc: 'Помятые крылья, двери, разбитый бампер, оптика, радиаторы или нарушение геометрии кузова.',
            },
            {
              tag: 'Безопасность',
              title: 'Сработавшие подушки Airbag',
              desc: 'Выкупаем машины со стреляной безопасностью и поврежденной торпедой без требования восстановления.',
            },
            {
              tag: 'Не на ходу',
              title: 'Стук двигателя или отказ АКПП',
              desc: 'Заклинивший мотор, пробитая прокладка ГБЦ, пинающийся вариатор или коробка в аварии.',
            },
            {
              tag: 'Тотал / на запчасти',
              title: 'Сильные аварии и утопленники',
              desc: 'Рассматриваем автомобили после серьезных столкновений с документами и без ограничений.',
            },
          ],
        },
        faq: {
          title: 'Вопросы по выкупу битых авто',
          items: [
            {
              q: 'Сколько стоит вызов эвакуатора и выезд оценщика?',
              a: 'Если мы договариваемся о выкупе — выезд мастера и эвакуатор по Батуми полностью бесплатны. Вы не платите ни одного лари.',
            },
            {
              q: 'Можно ли узнать цену по фото повреждений?',
              a: 'Да. Пришлите 5–6 фото (общий вид, место удара, салон, техпаспорт) в WhatsApp или Telegram — мастер СТО CheckPoint назовет реальную вилку за 10–15 минут.',
            },
            {
              q: 'Как переоформить машину, если она не может доехать до Service Agency?',
              a: 'Сотрудники сервиса помогают с доставкой авто эвакуатором на осмотр в Service Agency или оформлением сделки по установленной процедуре МВД Грузии.',
            },
          ],
        },
      },
      ka: {
        navLabel: 'ავარიული მანქანების გამოსყიდვა',
        seo: {
          title: 'ავარიული და დაზიანებული მანქანების გამოსყიდვა ბათუმში | SellPoint',
          description:
            'დაზიანებული, ავარიული და გაუმართავი ავტომობილების სასწრაფო გამოსყიდვა ბათუმში 2 საათში. უფასო ევაკუატორი, ოსტატის გასვლა, თანხა ადგილზე USD/GEL ან USDT.',
          keywords: [
            'ავარიული მანქანების ჩაბარება ბათუმი',
            'დაზიანებული მანქანის გაყიდვა ბათუმში',
            'ნაავარიები მანქანების გამოსყიდვა',
            'გაუმართავი ავტომობილის გამოსყიდვა',
          ],
        },
        hero: {
          badge: 'ბათუმი • უფასო ევაკუატორი',
          h1: 'ავარიული და დაზიანებული მანქანების გამოსყიდვა ბათუმში.',
          h1Accent: 'წავიყვანთ 2 საათში.',
          subtitle:
            'ვიბარებთ ავტომობილებს ავარიის შემდეგ, დაზიანებული ძარით, გახსნილი აირბაგებით, ძრავის ან გადაცემათა კოლოფის პრობლემით. შეფასება ჩვენი CheckPoint სერვისის საბითუმო ფასებით.',
          bullets: [
            {
              title: 'უფასო ევაკუატორი',
              desc: 'თუ მანქანა არ დადის — გამოვგზავნით ევაკუატორს ბათუმში ჩვენს ხარჯზე',
            },
            {
              title: 'ოსტატის გასვლა სკანერით',
              desc: 'შევაფასებთ ავტომობილს ადგილზე ან სერვისში 20 წუთში',
            },
            {
              title: 'სამართლიანი შეფასება',
              desc: 'რემონტს ვითვლით CheckPoint სერვისის თვითღირებულებით და არა გაბერილი ფასებით',
            },
            {
              title: 'თანხა და გადაფორმება',
              desc: 'ანაზღაურება ნაღდი USD/GEL ან USDT-ით და გაფორმება მომსახურების სააგენტოში',
            },
          ],
        },
        scenarios: {
          badge: 'რა დაზიანებებს ვიბარებთ',
          title: 'ნუ დახარჯავთ ათასობით დოლარს რემონტში გაყიდვამდე',
          desc: 'ავარიის შემდეგ მანქანის აღდგენა ბათუმში ხშირად თვეობით გრძელდება და იშვიათად ამართლებს ხარჯს. ჩვენ ვიბარებთ მანქანას არსებულ მდგომარეობაში.',
          items: [
            {
              tag: 'ავარიის შემდეგ',
              title: 'ძარისა და გეომეტრიის დაზიანება',
              desc: 'დაზიანებული ფრთები, კარები, ბამპერი, ფარები, რადიატორები ან ძარის გეომეტრია.',
            },
            {
              tag: 'უსაფრთხოება',
              title: 'გახსნილი აირბაგები (Airbag)',
              desc: 'ვიბარებთ მანქანებს გახსნილი ბალიშებით აღდგენის მოთხოვნის გარეშე.',
            },
            {
              tag: 'არ დადის',
              title: 'ძრავის ან კოლოფის დაზიანება',
              desc: 'გაჭედილი ძრავი, დაზიანებული ვარიატორი ან ავტომატური გადაცემათა კოლოფი.',
            },
            {
              tag: 'მძიმე ავარია',
              title: 'სერიოზული დაზიანებები',
              desc: 'განვიხილავთ მძიმედ დაზიანებულ ავტომობილებს ოფიციალური საბუთებით.',
            },
          ],
        },
        faq: {
          title: 'კითხვები ავარიული მანქანების გამოსყიდვაზე',
          items: [
            {
              q: 'რა ღირს ევაკუატორის გამოძახება და ოსტატის მოსვლა?',
              a: 'გამოსყიდვაზე შეთანხმების შემთხვევაში ოსტატის გასვლა და ევაკუატორი ბათუმში სრულიად უფასოა.',
            },
            {
              q: 'შეიძლება ფასის გაგება ფოტოებით?',
              a: 'დიახ. გამოგვიგზავნეთ 5–6 ფოტო და ტექპასპორტი WhatsApp-ში — CheckPoint-ის ოსტატი მოგწერთ რეალურ ფასს 10–15 წუთში.',
            },
            {
              q: 'როგორ ხდება გადაფორმება თუ მანქანა არ იქოქება?',
              a: 'ჩვენი ევაკუატორით გადაგვყავს ავტომობილი მომსახურების სააგენტოში და ყველა პროცედურას ერთად ვასრულებთ.',
            },
          ],
        },
      },
      en: {
        navLabel: 'Damaged & Accident Car Buyout',
        seo: {
          title: 'Sell Damaged or Accident Car in Batumi — Free Tow Truck | SellPoint',
          description:
            'Instant buyout of crashed, damaged, and non-running cars in Batumi in 2 hours. Free flatbed tow truck, on-site mechanic inspection, cash USD/GEL or USDT.',
          keywords: [
            'sell damaged car batumi',
            'sell crashed car batumi',
            'non running car buyer batumi',
            'accident car buyout georgia',
          ],
        },
        hero: {
          badge: 'Batumi • Free Tow Truck',
          h1: 'Damaged & Accident Car Buyout in Batumi.',
          h1Accent: 'Picked up in 2 hours.',
          subtitle:
            'We buy vehicles after collisions, with body damage, deployed airbags, blown engines or failing transmissions. Repair costs are calculated at our CheckPoint workshop wholesale rates.',
          bullets: [
            {
              title: 'Free Flatbed Tow Truck',
              desc: 'If the car cannot drive, we send our own tow truck anywhere in Batumi free of charge',
            },
            {
              title: 'Mobile Mechanic with Scanner',
              desc: 'We inspect the car at its parking location or at our workshop in 20 minutes',
            },
            {
              title: 'Fair Salvage Valuation',
              desc: 'We calculate repairs at internal CheckPoint workshop cost, not inflated retail quotes',
            },
            {
              title: 'Instant Cash & Title Transfer',
              desc: 'Paid in USD/GEL cash or USDT with full deregistration at MIA Service Agency',
            },
          ],
        },
        scenarios: {
          badge: 'Damage Types We Buy',
          title: 'Do not sink thousands of dollars into repairs before selling',
          desc: 'Restoring a wrecked car in Batumi often takes months and rarely pays back on resale. We buy your car as-is today.',
          items: [
            {
              tag: 'Collision',
              title: 'Body & Frame Damage',
              desc: 'Dented panels, broken bumpers, headlights, radiators or structural damage.',
            },
            {
              tag: 'Safety',
              title: 'Deployed Airbags',
              desc: 'We buy cars with blown airbags and damaged dashboards without requiring restoration.',
            },
            {
              tag: 'Non-Running',
              title: 'Engine or Gearbox Failure',
              desc: 'Seized engine, blown head gasket, slipping CVT or transmission in limp mode.',
            },
            {
              tag: 'Heavy Damage',
              title: 'Total Loss & Salvage',
              desc: 'We purchase heavily damaged vehicles with clean registration documents.',
            },
          ],
        },
        faq: {
          title: 'FAQ on Selling a Damaged Car',
          items: [
            {
              q: 'How much does the tow truck or on-site inspection cost?',
              a: 'When we agree on the buyout price, both mechanic dispatch and towing across Batumi are 100% free for you.',
            },
            {
              q: 'Can I get an estimate from photos?',
              a: 'Yes. Send 5–6 clear photos of the damage and your registration card via WhatsApp or Telegram — our CheckPoint technician replies with a price range in 10–15 minutes.',
            },
            {
              q: 'How is ownership transferred if the car cannot drive to the Service Agency?',
              a: 'We transport the vehicle on our flatbed to the MIA Service Agency for verification and complete the official transfer together.',
            },
          ],
        },
      },
    },
  },

  'vykup-kreditnyh-avto': {
    slug: 'vykup-kreditnyh-avto',
    defaultCondition: 'pledged',
    translations: {
      ru: {
        navLabel: 'Выкуп кредитных и залоговых авто',
        seo: {
          title: 'Выкуп кредитных и залоговых авто в Батуми (TBC, BOG, Mogo) | SellPoint',
          description:
            'Срочный выкуп автомобилей в кредите, лизинге или залоге банков TBC, Bank of Georgia, Mogo в Батуми. Сами погасим долг в день сделки и выплатим разницу наличными.',
          keywords: [
            'выкуп кредитных авто батуми',
            'продать залоговое авто грузия',
            'выкуп авто в лизинге mogo батуми',
            'продать авто в кредите tbc bog',
          ],
        },
        hero: {
          badge: 'TBC • Bank of Georgia • Mogo • Лизинг',
          h1: 'Выкуп кредитных и залоговых авто в Батуми.',
          h1Accent: 'Закроем долг за 1 день.',
          subtitle:
            'Покупатели с MyAuto боятся залогов и требуют сначала закрыть кредит своими деньгами. Мы сами гасим остаток долга в банке или лизинговой компании, снимаем арест и отдаем разницу вам на руки.',
          bullets: [
            {
              title: 'Работаем с TBC, BOG, Mogo',
              desc: 'Выкупаем авто из банковских кредитов, автоломбардов и лизинговых компаний Грузии',
            },
            {
              title: 'Погашение долга нашими средствами',
              desc: 'Вносим сумму закрытия прямо в отделении банка или через официальный счет при вас',
            },
            {
              title: 'Снятие обременения',
              desc: 'Дожидаемся снятия залога в базе Service Agency и сразу переоформляем авто',
            },
            {
              title: 'Разница — сразу на руки',
              desc: 'Остаток стоимости после закрытия долга выплачиваем в USD, GEL или USDT',
            },
          ],
        },
        scenarios: {
          badge: 'Какие обременения решаем',
          title: 'Законный и безопасный выход из автокредита или лизинга',
          desc: 'Вся процедура проходит официально в банке и Service Agency MIA. Вы получаете справку о полном закрытии долга и свободные деньги.',
          items: [
            {
              tag: 'Банки Грузии',
              title: 'Автокредит TBC Bank / Bank of Georgia',
              desc: 'Запрашиваем точную сумму досрочного погашения, закрываем кредит и снимаем залог в тот же день.',
            },
            {
              tag: 'Лизинг',
              title: 'Mogo, Georgian Leasing и др.',
              desc: 'Выкупаем автомобиль у лизинговой компании с оформлением всех закрывающих документов.',
            },
            {
              tag: 'Ломбарды / МФО',
              title: 'Автоломбарды (Rico, Swiss Capital)',
              desc: 'Погашаем задолженность перед МФО, чтобы вы перестали платить высокие проценты.',
            },
            {
              tag: 'Штрафы',
              title: 'Неоплаченные штрафы и парковка',
              desc: 'Помогаем закрыть накопившиеся видеоштрафы перед переоформлением в МВД.',
            },
          ],
        },
        faq: {
          title: 'Вопросы по выкупу залоговых авто',
          items: [
            {
              q: 'Сколько времени занимает снятие залога после оплаты?',
              a: 'В TBC Bank и Bank of Georgia снятие залога обычно проходит в течение 1–3 часов в рабочий день. В Mogo и МФО — в день обращения или на следующий рабочий день.',
            },
            {
              q: 'Нужно ли мне вносить свои деньги для закрытия кредита?',
              a: 'Нет, если рыночная цена выкупа превышает остаток долга. Мы вносим деньги в банк сами, а разницу отдаем вам.',
            },
            {
              q: 'Какие документы нужны для оценки кредитного авто?',
              a: 'Фото машины, техпаспорт и скриншот/справка об остатке основного долга в банке или лизинговой компании.',
            },
          ],
        },
      },
      ka: {
        navLabel: 'დაგირავებული და საკრედიტო ავტომობილები',
        seo: {
          title: 'დაგირავებული და საკრედიტო მანქანების გამოსყიდვა ბათუმში (TBC, BOG, Mogo)',
          description:
            'ავტომობილების სასწრაფო გამოსყიდვა TBC, საქართველოს ბანკის, Mogo-ს და ავტოლომბარდის სესხიდან ბათუმში. ვფარავთ სესხს და სხვაობას გაძლევთ ხელზე.',
          keywords: [
            'დაგირავებული მანქანის გაყიდვა ბათუმი',
            'ავტოლომბარდიდან გამოსყიდვა ბათუმი',
            'მანქანის გაყიდვა მოგო ლიზინგი',
            'საკრედიტო მანქანების ჩაბარება',
          ],
        },
        hero: {
          badge: 'TBC • Bank of Georgia • Mogo • ლიზინგი',
          h1: 'დაგირავებული და საკრედიტო მანქანების გამოსყიდვა ბათუმში.',
          h1Accent: 'დავფარავთ ვალს 1 დღეში.',
          subtitle:
            'MyAuto-ს მყიდველები უფრთხიან გირავნობას. ჩვენ თვითონ ვფარავთ ნარჩენ სესხს ბანკში ან სალიზინგოში, ვხსნით ყადაღას და დარჩენილ თანხას გაძლევთ ხელზე.',
          bullets: [
            {
              title: 'TBC, BOG, Mogo, ლომბარდები',
              desc: 'ვიბარებთ მანქანებს საბანკო კრედიტებიდან, ავტოლომბარდებიდან და ლიზინგიდან',
            },
            {
              title: 'ვალის დაფარვა ჩვენი თანხით',
              desc: 'თანხას ვრიცხავთ უშუალოდ ბანკში თქვენი თანდასწრებით',
            },
            {
              title: 'გირავნობის მოხსნა',
              desc: 'ველოდებით ბაზაში ყადაღის მოხსნას და ვაფორმებთ მომსახურების სააგენტოში',
            },
            {
              title: 'სხვაობა — მომენტალურად',
              desc: 'დარჩენილ თანხას იღებთ ნაღდი USD, GEL ან USDT სახით',
            },
          ],
        },
        scenarios: {
          badge: 'რა ვალდებულებებს ვაგვარებთ',
          title: 'უსაფრთხო და ოფიციალური გამოსავალი ავტოსესხიდან',
          desc: 'ყველა პროცედურა მიმდინარეობს ბანკსა და შსს-ს მომსახურების სააგენტოში ოფიციალურად.',
          items: [
            {
              tag: 'ბანკები',
              title: 'TBC Bank / საქართველოს ბანკი',
              desc: 'ვითხოვთ წინსწრებით დაფარვის ცნობას, ვფარავთ სესხს და ვხსნით გირავნობას იმავე დღეს.',
            },
            {
              tag: 'ლიზინგი',
              title: 'Mogo და სალიზინგო კომპანიები',
              desc: 'გამოვისყიდით ავტომობილს სალიზინგო კომპანიისგან სრული დოკუმენტაციით.',
            },
            {
              tag: 'მიკროსაფინანსო',
              title: 'ავტოლომბარდები (Rico, Swiss Capital)',
              desc: 'ვფარავთ ლომბარდის ვალს, რათა აღარ იხადოთ მაღალი პროცენტები.',
            },
            {
              tag: 'ჯარიმები',
              title: 'გადაუხდელი ვიდეოჯარიმები',
              desc: 'გეხმარებით დაგროვილი ჯარიმების დაფარვაში გადაფორმების დროს.',
            },
          ],
        },
        faq: {
          title: 'კითხვები დაგირავებულ მანქანებზე',
          items: [
            {
              q: 'რამდენ დროში იხსნება გირავნობა დაფარვის შემდეგ?',
              a: 'TBC-სა და საქართველოს ბანკში გირავნობა ძირითადად 1–3 საათში იხსნება სამუშაო დღეს.',
            },
            {
              q: 'მჭირდება თუ არა საკუთარი თანხის დამატება?',
              a: 'არა, თუ გამოსყიდვის ფასი აღემატება დარჩენილ ვალს. სესხს ჩვენ ვფარავთ, სხვაობას კი თქვენ გაძლევთ.',
            },
            {
              q: 'რა საბუთებია საჭირო შესაფასებლად?',
              a: 'მანქანის ფოტოები, ტექპასპორტი და ბანკის/ლიზინგის ნარჩენი თანხის მონაცემი.',
            },
          ],
        },
      },
      en: {
        navLabel: 'Financed & Lien Car Buyout',
        seo: {
          title: 'Sell Car Under Bank Loan or Lease in Batumi (TBC, BOG, Mogo) | SellPoint',
          description:
            'Fast buyout of financed, pledged, or leased cars in Batumi (TBC Bank, Bank of Georgia, Mogo). We pay off your loan directly and pay you the remaining equity in cash.',
          keywords: [
            'sell financed car batumi',
            'sell car with bank loan georgia',
            'mogo lease buyout batumi',
            'sell car under tbc bog loan',
          ],
        },
        hero: {
          badge: 'TBC • Bank of Georgia • Mogo • Leasing',
          h1: 'Buyout of Financed & Pledged Cars in Batumi.',
          h1Accent: 'Loan cleared in 1 day.',
          subtitle:
            'Private buyers on MyAuto avoid cars with active bank liens. We settle your remaining loan balance directly with the bank or leasing company, clear the lien, and hand you the difference.',
          bullets: [
            {
              title: 'TBC, BOG, Mogo & Pawnbrokers',
              desc: 'We buy out vehicles financed through Georgian banks, leasing firms, and microfinance lenders',
            },
            {
              title: 'Debt Paid With Our Funds',
              desc: 'We deposit the payoff amount directly at the bank branch in your presence',
            },
            {
              title: 'Official Lien Release',
              desc: 'We wait for the restriction to clear in MIA Service Agency and transfer the title',
            },
            {
              title: 'Equity Paid Immediately',
              desc: 'You receive the remaining balance in USD/GEL cash or USDT on the spot',
            },
          ],
        },
        scenarios: {
          badge: 'Liens We Handle',
          title: 'Clean, legal exit from a car loan or lease',
          desc: 'Every step is completed officially through the bank branch and MIA Service Agency. You leave debt-free with cash in hand.',
          items: [
            {
              tag: 'Georgian Banks',
              title: 'TBC Bank & Bank of Georgia Loans',
              desc: 'We request an exact early payoff statement, settle the debt, and lift the lien the same day.',
            },
            {
              tag: 'Leasing',
              title: 'Mogo & Auto Leasing Companies',
              desc: 'We buy out your leased car with full closing documentation.',
            },
            {
              tag: 'Microfinance',
              title: 'Auto Pawn & MFOs (Rico, Swiss Capital)',
              desc: 'We close high-interest auto collateral loans quickly so you stop overpaying.',
            },
            {
              tag: 'Fines',
              title: 'Unpaid Traffic Fines',
              desc: 'We help settle pending camera fines during deregistration at the Agency.',
            },
          ],
        },
        faq: {
          title: 'FAQ on Financed & Pledged Cars',
          items: [
            {
              q: 'How long does lien removal take after paying off the loan?',
              a: 'With TBC Bank and Bank of Georgia, lien release typically takes 1–3 hours on a business day.',
            },
            {
              q: 'Do I need my own cash to close the loan first?',
              a: 'No, as long as the buyout value exceeds your remaining payoff balance. We pay the lender directly and give you the difference.',
            },
            {
              q: 'What do I need to get a quote?',
              a: 'Photos of the vehicle, tech passport, and a screenshot or statement showing the remaining principal balance.',
            },
          ],
        },
      },
    },
  },

  'vykup-inostrannyh-nomerov': {
    slug: 'vykup-inostrannyh-nomerov',
    defaultCondition: 'good',
    translations: {
      ru: {
        navLabel: 'Выкуп авто на иностранных номерах',
        seo: {
          title: 'Выкуп авто на иностранных номерах в Батуми (РФ, UA, BY, AM, KZ) | SellPoint',
          description:
            'Срочный выкуп нерастаможенных авто и машин на иностранных номерах (РФ, Украина, Беларусь, Армения, Казахстан) в Батуми. Оценка с учетом растаможки или экспорта.',
          keywords: [
            'продать авто на российских номерах в грузии',
            'выкуп авто на иностранных номерах батуми',
            'продать нерастаможенное авто в батуми',
            'выкуп авто номера украины беларуси грузия',
          ],
        },
        hero: {
          badge: 'РФ • UA • BY • AM • KZ • Транзиты',
          h1: 'Выкуп авто на иностранных номерах в Батуми.',
          h1Accent: 'С учетом растаможки.',
          subtitle:
            'Истекает срок временного ввоза 90 дней, переезжаете в другую страну или не хотите тратить время на растаможку? Оценим ваш автомобиль с учетом таможенных пошлин и выкупим за 1 день.',
          bullets: [
            {
              title: 'Любой иностранный учет',
              desc: 'Рассматриваем авто на номерах РФ, Украины, Беларуси, Армении, Казахстана, ЕС и США',
            },
            {
              title: 'Точный расчет таможни',
              desc: 'Сразу считаем стоимость растаможки в Грузии и называем чистую сумму вам на руки',
            },
            {
              title: 'Истекают 90 дней пребывания',
              desc: 'Помогаем решить вопрос срочно без просрочки и штрафов на границе',
            },
            {
              title: 'Осмотр на СТО CheckPoint',
              desc: 'Прозрачная диагностика за 20 минут и расчет наличными USD / GEL или USDT',
            },
          ],
        },
        scenarios: {
          badge: 'Когда это актуально',
          title: 'Решаем задачу с иностранным учетом без лишней беготни',
          desc: 'Продажа машины на иностранных номерах частнику почти невозможна из-за таможенных формальностей. Мы знаем все процедуры на таможне в Батуми.',
          items: [
            {
              tag: 'Срок 90 дней',
              title: 'Заканчивается срок временного ввоза',
              desc: 'Чтобы не делать визаран на машине и не платить ежедневные штрафы за просрочку.',
            },
            {
              tag: 'Релокация',
              title: 'Переезд из Грузии в Европу или Азию',
              desc: 'Нет смысла гнать машину обратно или бросать на парковке — превратите ее в USD или USDT.',
            },
            {
              tag: 'Транзиты',
              title: 'Нерастаможенные авто из США / Европы',
              desc: 'Выкупаем свежие автомобили на транзитных номерах (от 2015 года) до или в процессе растаможки.',
            },
            {
              tag: 'Под ключ',
              title: 'Сопровождение оформления',
              desc: 'Подскажем все нюансы по снятию с учета и документам, чтобы у вас не осталось налоговых хвостов.',
            },
          ],
        },
        faq: {
          title: 'Вопросы по авто на иностранных номерах',
          items: [
            {
              q: 'Как формируется цена выкупа для нерастаможенного авто?',
              a: 'Мы берем рыночную стоимость аналогичного растаможенного авто в Грузии, вычитаем официальную стоимость растаможки (по году и объему двигателя) и наш дисконт за срочный выкуп.',
            },
            {
              q: 'Выкупаете ли вы машины старше 2015 года на иностранных номерах?',
              a: 'Из-за высоких таможенных ставок в Грузии (и ограничений стандарта Euro-5) мы работаем преимущественно с автомобилями от 2015 года выпуска.',
            },
            {
              q: 'Какие документы нужны от владельца?',
              a: 'Паспорт владельца и оригиналы регистрационных документов на автомобиль (СТС / техпаспорт).',
            },
          ],
        },
      },
      ka: {
        navLabel: 'უცხოური ნომრების მქონე ავტოები',
        seo: {
          title: 'უცხოური ნომრებისა და განუბაჟებელი მანქანების გამოსყიდვა ბათუმში | SellPoint',
          description:
            'განუბაჟებელი და უცხოურ ნომრებზე მყოფი ავტომობილების (RU, UA, BY, AM, KZ, ტრანზიტი) სასწრაფო გამოსყიდვა ბათუმში.',
          keywords: [
            'განუბაჟებელი მანქანების გამოსყიდვა ბათუმი',
            'უცხოურ ნომრებზე მანქანის გაყიდვა',
            'ტრანზიტული ავტომობილების ჩაბარება ბათუმში',
          ],
        },
        hero: {
          badge: 'RU • UA • BY • AM • KZ • ტრანზიტი',
          h1: 'უცხოურ ნომრებზე და განუბაჟებელი მანქანების გამოსყიდვა ბათუმში.',
          h1Accent: 'განბაჟების გათვალისწინებით.',
          subtitle:
            'იწურება 90-დღიანი ვადა ან გეჩქარებათ გამგზავრება? ჩვენ დავითვლით განბაჟების ზუსტ ღირებულებას და გამოვისყიდით ავტომობილს 1 დღეში.',
          bullets: [
            {
              title: 'ნებისმიერი უცხოური აღრიცხვა',
              desc: 'განვიხილავთ RU, UA, BY, AM, KZ, EU და US ტრანზიტულ ავტომობილებს',
            },
            {
              title: 'განბაჟების ზუსტი გათვლა',
              desc: 'წინასწარ გეუბნებით სუფთა თანხას, რომელსაც მიიღებთ ხელზე',
            },
            {
              title: '90-დღიანი ვადის გადაწყვეტა',
              desc: 'სწრაფი გარიგება საზღვარზე ჯარიმების თავიდან ასაცილებლად',
            },
            {
              title: 'CheckPoint სერვისი და ნაღდი ფული',
              desc: '20-წუთიანი შემოწმება და ანაზღაურება USD / GEL ან USDT-ით',
            },
          ],
        },
        scenarios: {
          badge: 'როდის არის აქტუალური',
          title: 'სწრაფი გადაწყვეტა უცხოური რეგისტრაციის ავტომობილებისთვის',
          desc: 'ჩვენ ვიცით ბათუმის საბაჟოს ყველა პროცედურა და ვამარტივებთ გაყიდვის პროცესს.',
          items: [
            {
              tag: '90 დღე',
              title: 'იწურება დროებითი შემოყვანის ვადა',
              desc: 'აღარ დაგჭირდებათ საზღვრის გადაკვეთა ან ჯარიმების გადახდა.',
            },
            {
              tag: 'გამგზავრება',
              title: 'ქვეყნიდან გადასვლა',
              desc: 'მიიღეთ ნაღდი USD ან USDT მანქანის პარკინგზე დატოვების ნაცვლად.',
            },
            {
              tag: 'ტრანზიტები',
              title: 'განუბაჟებელი მანქანები აშშ/ევროპიდან',
              desc: 'ვიბარებთ 2015+ წლის ტრანზიტულ ავტომობილებს სწრაფად.',
            },
            {
              tag: 'გაფორმება',
              title: 'საბუთების სრული მხარდაჭერა',
              desc: 'ვუზრუნველყოფთ სწორ და გამჭვირვალე იურიდიულ პროცედურას.',
            },
          ],
        },
        faq: {
          title: 'კითხვები უცხოური ნომრების მქონე ავტოებზე',
          items: [
            {
              q: 'როგორ ითვლება განუბაჟებელი მანქანის ფასი?',
              a: 'საბაზრო ღირებულებას აკლდება ოფიციალური განბაჟების ხარჯი და სასწრაფო გამოსყიდვის დისკონტი.',
            },
            {
              q: 'რომელი წლიდან იბარებთ უცხოურ მანქანებს?',
              a: 'საქართველოს საბაჟო რეგულაციებიდან (Euro-5) გამომდინარე ვმუშაობთ ძირითადად 2015 წლიდან გამოშვებულ ავტომობილებზე.',
            },
            {
              q: 'რა დოკუმენტებია საჭირო?',
              a: 'მფლობელის პასპორტი და ავტომობილის ორიგინალი ტექპასპორტი.',
            },
          ],
        },
      },
      en: {
        navLabel: 'Foreign-Plated & Uncustomed Cars',
        seo: {
          title: 'Sell Foreign-Plated or Uncustomed Car in Batumi | SellPoint',
          description:
            'Fast buyout of foreign-registered and uncustomed cars (RU, UA, BY, AM, KZ, EU, transit plates) in Batumi. Clear customs calculation and instant USD/USDT payout.',
          keywords: [
            'sell foreign plated car in georgia',
            'sell uncustomed car batumi',
            'sell car on transit plates batumi',
            '90 day temporary import car sell georgia',
          ],
        },
        hero: {
          badge: 'RU • UA • BY • AM • KZ • Transit',
          h1: 'Buyout of Foreign-Plated Cars in Batumi.',
          h1Accent: 'Customs factored in.',
          subtitle:
            'Is your 90-day temporary import period expiring, or are you relocating out of Georgia? We calculate exact customs clearance costs and buy your car within 1 day.',
          bullets: [
            {
              title: 'Foreign & Transit Plates',
              desc: 'We evaluate vehicles registered in RU, UA, BY, AM, KZ, EU, and US transit cars',
            },
            {
              title: 'Transparent Customs Math',
              desc: 'We calculate Georgian customs duty upfront and quote your net take-home payout',
            },
            {
              title: 'Avoid 90-Day Overstay Fines',
              desc: 'Fast solution before your temporary import deadline expires',
            },
            {
              title: 'CheckPoint Inspection & Instant Pay',
              desc: '20-minute workshop diagnostic and immediate USD, GEL, or USDT payout',
            },
          ],
        },
        scenarios: {
          badge: 'When This Helps',
          title: 'Sell a foreign-registered car without customs headaches',
          desc: 'Private buyers rarely deal with uncustomed vehicles. Our team handles Batumi customs procedures daily.',
          items: [
            {
              tag: '90-Day Limit',
              title: 'Expiring Temporary Import',
              desc: 'Avoid border runs and daily customs overstay penalties.',
            },
            {
              tag: 'Relocation',
              title: 'Leaving Georgia Urgently',
              desc: 'Convert your vehicle into cash USD or USDT before your flight.',
            },
            {
              tag: 'Transit',
              title: 'Uncustomed US / EU Imports',
              desc: 'We buy 2015+ vehicles on transit plates before or during customs clearance.',
            },
            {
              tag: 'Turnkey',
              title: 'Clean Legal Handover',
              desc: 'Full guidance on paperwork so no liabilities remain in your name.',
            },
          ],
        },
        faq: {
          title: 'FAQ on Foreign-Plated Vehicles',
          items: [
            {
              q: 'How do you calculate the offer for an uncustomed car?',
              a: 'We take the local cleared market value in Georgia, subtract official Georgian customs duty (based on year and engine size) and our express buyout margin.',
            },
            {
              q: 'Do you buy foreign-plated cars older than 2015?',
              a: 'Due to Georgia’s Euro-5 import standards and high customs tariffs on older vehicles, we primarily buy 2015 and newer models.',
            },
            {
              q: 'What documents are required?',
              a: 'Owner’s passport and original foreign vehicle registration certificate.',
            },
          ],
        },
      },
    },
  },

  'vykup-gibridov': {
    slug: 'vykup-gibridov',
    defaultCondition: 'good',
    translations: {
      ru: {
        navLabel: 'Выкуп гибридов (Toyota, Lexus, Ford)',
        seo: {
          title: 'Срочный выкуп гибридов в Батуми — Toyota Prius, Camry, Lexus | SellPoint',
          description:
            'Выкуп гибридных авто в Батуми за 2 часа: Toyota Prius, Camry Hybrid, Aqua, RAV4, Lexus CT/RX, Ford Fusion. Профессиональная диагностика ВВБ на СТО CheckPoint.',
          keywords: [
            'выкуп гибридов батуми',
            'продать toyota prius батуми срочно',
            'выкуп toyota camry hybrid батуми',
            'продать гибрид с ошибкой батареи батуми',
          ],
        },
        hero: {
          badge: 'Toyota Prius • Camry • RAV4 • Lexus • Ford',
          h1: 'Срочный выкуп гибридов в Батуми.',
          h1Accent: 'Знаем реальную цену ВВБ.',
          subtitle:
            'Гибриды — самый ликвидный сегмент Батуми, поэтому по ним мы даем минимальный дисконт. Проверяем высоковольтную батарею и инвертор профессиональным сканером на нашем СТО CheckPoint — выкупаем даже с ошибкой Hybrid System.',
          bullets: [
            {
              title: 'Повышенная оценка на ликвидные гибриды',
              desc: 'Toyota Prius, Camry, Aqua, Corolla, RAV4, Lexus и Ford Fusion Hybrid от 2015 года',
            },
            {
              title: 'Точная проверка батареи (ВВБ)',
              desc: 'Читаем каждую ячейку батареи на сканере при вас — никакого «гадания»',
            },
            {
              title: 'Выкупаем с ошибкой Hybrid System',
              desc: 'Просаженная батарея, ошибка ABS/бустера или инвертора — не проблема, чиним сами',
            },
            {
              title: 'Сделка за 1.5 – 2 часа',
              desc: 'Оформление в Service Agency и мгновенная выплата USD / GEL / USDT',
            },
          ],
        },
        scenarios: {
          badge: 'Популярные модели',
          title: 'Какие гибридные автомобили мы выкупаем быстрее всего',
          desc: 'На популярные гибриды у нас всегда есть спрос, поэтому вы получаете ответ по цене в течение 10 минут.',
          items: [
            {
              tag: 'Топ спроса',
              title: 'Toyota Prius / Prius Prime / Aqua',
              desc: 'Любые комплектации от 2015 года, включая авто после работы в такси или с пробегом.',
            },
            {
              tag: 'Бизнес-класс',
              title: 'Toyota Camry / Avalon / Lexus ES',
              desc: 'Быстрая оценка и повышенный лимит наличных в кассе для дорогих комплектаций.',
            },
            {
              tag: 'Кроссоверы',
              title: 'Toyota RAV4 / Highlander / Lexus RX / NX',
              desc: 'Полный и передний привод, гибриды и плагин-гибриды.',
            },
            {
              tag: 'С нюансами ВВБ',
              title: 'Ford Fusion / Hyundai Sonata / Kia Optima',
              desc: 'Выкупаем даже при горящем Check Hybrid System, ошибках катализатора или бустера тормозов.',
            },
          ],
        },
        faq: {
          title: 'Вопросы по выкупу гибридов',
          items: [
            {
              q: 'Выкупаете ли вы гибриды с уставшей батареей или ошибкой P0A80?',
              a: 'Да. У нас собственный сервис CheckPoint и доступ к элементам ВВБ по оптовой цене, поэтому мы легко выкупаем гибриды с ошибками батареи или инвертора.',
            },
            {
              q: 'Влияет ли, что гибрид пригнан из США (Copart / IAAI)?',
              a: 'Большинство авто в Батуми из США — это стандарт рынка. Мы просто смотрим VIN и реальное качество восстановления на подъемнике.',
            },
            {
              q: 'Как быстро я получу деньги за Toyota Prius или Camry?',
              a: 'Обычно на весь процесс — от осмотра на СТО до получения наличных или USDT после Service Agency — уходит 1,5–2 часа.',
            },
          ],
        },
      },
      ka: {
        navLabel: 'ჰიბრიდების გამოსყიდვა (Toyota, Lexus)',
        seo: {
          title: 'ჰიბრიდული ავტომობილების სასწრაფო გამოსყიდვა ბათუმში — Prius, Camry, Lexus',
          description:
            'ჰიბრიდების სწრაფი გამოსყიდვა ბათუმში 2 საათში: Toyota Prius, Camry Hybrid, Aqua, RAV4, Lexus. ბატარეის დიაგნოსტიკა CheckPoint სერვისში.',
          keywords: [
            'ჰიბრიდების გამოსყიდვა ბათუმი',
            'toyota prius ჩაბარება ბათუმში',
            'camry hybrid გაყიდვა სასწრაფოდ',
          ],
        },
        hero: {
          badge: 'Toyota Prius • Camry • RAV4 • Lexus • Ford',
          h1: 'ჰიბრიდული ავტომობილების სასწრაფო გამოსყიდვა ბათუმში.',
          h1Accent: 'საუკეთესო პირობები ლიკვიდურ მოდელებზე.',
          subtitle:
            'ჰიბრიდები ბათუმში ყველაზე მოთხოვნადი სეგმენტია. ვამოწმებთ ბატარეას და ინვერტორს სკანერით CheckPoint სერვისში — ვიბარებთ Hybrid System-ის შეცდომითაც კი.',
          bullets: [
            {
              title: 'მაღალი შეფასება ლიკვიდურ ჰიბრიდებზე',
              desc: 'Toyota Prius, Camry, Aqua, RAV4, Lexus და Ford Fusion Hybrid 2015 წლიდან',
            },
            {
              title: 'ბატარეის ზუსტი დიაგნოსტიკა',
              desc: 'ვამოწმებთ ყველა უჯრედს თქვენი თანდასწრებით სკანერზე',
            },
            {
              title: 'ვიბარებთ ბატარეის შეცდომითაც',
              desc: 'დასუსტებული ბატარეა ან ABS-ის პრობლემა დაბრკოლება არ არის',
            },
            {
              title: 'გარიგება 1.5 – 2 საათში',
              desc: 'გადაფორმება სააგენტოში და მომენტალური ანაზღაურება USD / GEL / USDT',
            },
          ],
        },
        scenarios: {
          badge: 'პოპულარული მოდელები',
          title: 'რომელ ჰიბრიდებს ვიბარებთ ყველაზე სწრაფად',
          desc: 'პოპულარულ ჰიბრიდებზე პასუხს ფასის შესახებ 10 წუთში მიიღებთ.',
          items: [
            {
              tag: 'ტოპ მოთხოვნა',
              title: 'Toyota Prius / Prius Prime / Aqua',
              desc: 'ნებისმიერი კომპლექტაცია 2015 წლიდან.',
            },
            {
              tag: 'ბიზნეს კლასი',
              title: 'Toyota Camry / Avalon / Lexus ES',
              desc: 'სწრაფი შეფასება და ნაღდი ფული ადგილზევე.',
            },
            {
              tag: 'კროსოვერები',
              title: 'Toyota RAV4 / Highlander / Lexus RX / NX',
              desc: 'სრული და წინა ამძრავი ჰიბრიდები.',
            },
            {
              tag: 'პრობლემური ბატარეით',
              title: 'Ford Fusion / Hyundai Sonata / Kia Optima',
              desc: 'ვიბარებთ Check Hybrid System შეცდომითაც.',
            },
          ],
        },
        faq: {
          title: 'კითხვები ჰიბრიდების გამოსყიდვაზე',
          items: [
            {
              q: 'იბარებთ თუ არა ჰიბრიდს დასუსტებული ბატარეით (P0A80)?',
              a: 'დიახ. CheckPoint სერვისში თავად ვარემონტებთ ჰიბრიდულ სისტემებს, ამიტომ ბატარეის პრობლემა ხელისშემშლელი არ არის.',
            },
            {
              q: 'აშშ-დან (Copart/IAAI) ჩამოყვანილ მანქანებს იბარებთ?',
              a: 'დიახ, ბათუმში მანქანების უმეტესობა აშშ-დანაა. ჩვენ უბრალოდ ვამოწმებთ VIN კოდს და რეალურ ტექნიკურ მდგომარეობას.',
            },
            {
              q: 'რამდენ ხანში მივიღებ თანხას?',
              a: 'სერვისში შემოწმებიდან თანხის მიღებამდე საშუალოდ 1.5–2 საათი სჭირდება.',
            },
          ],
        },
      },
      en: {
        navLabel: 'Hybrid Car Buyout (Toyota, Lexus)',
        seo: {
          title: 'Instant Hybrid Car Buyout in Batumi — Toyota Prius, Camry, Lexus | SellPoint',
          description:
            'Fast buyout of hybrid cars in Batumi in 2 hours: Toyota Prius, Camry Hybrid, RAV4, Lexus, Ford Fusion. Professional HV battery diagnostics at CheckPoint workshop.',
          keywords: [
            'sell hybrid car batumi',
            'sell toyota prius batumi',
            'toyota camry hybrid buyer batumi',
            'sell hybrid with battery error georgia',
          ],
        },
        hero: {
          badge: 'Toyota Prius • Camry • RAV4 • Lexus • Ford',
          h1: 'Instant Hybrid Car Buyout in Batumi.',
          h1Accent: 'Best terms for popular hybrids.',
          subtitle:
            'Hybrids are Batumi’s most liquid segment, so we offer our tightest margins on them. We test the HV battery cells with a diagnostic scanner at CheckPoint — and even buy hybrids with Check Hybrid System warnings.',
          bullets: [
            {
              title: 'Top Payouts on Liquid Hybrids',
              desc: 'Toyota Prius, Camry, Aqua, Corolla, RAV4, Lexus & Ford Fusion Hybrid (2015+)',
            },
            {
              title: 'Real HV Battery Cell Scan',
              desc: 'We check every battery block on the scanner in front of you — zero guesswork',
            },
            {
              title: 'Hybrid System Warnings Accepted',
              desc: 'Weak HV battery, ABS booster or inverter faults are no problem — we service them in-house',
            },
            {
              title: 'Closed in 1.5 – 2 Hours',
              desc: 'MIA Service Agency transfer and immediate USD / GEL / USDT payout',
            },
          ],
        },
        scenarios: {
          badge: 'Popular Models',
          title: 'Hybrid models we buy the fastest',
          desc: 'Get a realistic price range within 10 minutes via WhatsApp or Telegram.',
          items: [
            {
              tag: 'Most Popular',
              title: 'Toyota Prius / Prius Prime / Aqua',
              desc: 'Any trim from 2015+, including high-mileage vehicles.',
            },
            {
              tag: 'Midsize & Luxury',
              title: 'Toyota Camry / Avalon / Lexus ES',
              desc: 'Fast valuation and ready cash reserves for higher-value trims.',
            },
            {
              tag: 'SUVs',
              title: 'Toyota RAV4 / Highlander / Lexus RX / NX',
              desc: 'AWD and FWD hybrids and plug-in hybrids.',
            },
            {
              tag: 'With Faults',
              title: 'Ford Fusion / Hyundai Sonata / Kia Optima',
              desc: 'We buy even with active hybrid battery, catalyst or brake booster warnings.',
            },
          ],
        },
        faq: {
          title: 'FAQ on Selling a Hybrid in Batumi',
          items: [
            {
              q: 'Do you buy hybrids with a weak HV battery or P0A80 code?',
              a: 'Yes. Because we operate our own CheckPoint workshop with wholesale battery parts, HV battery or inverter issues are not a dealbreaker.',
            },
            {
              q: 'Do you buy US-imported hybrids (Copart / IAAI)?',
              a: 'Yes, most vehicles in Batumi come from US auctions. We simply check the VIN history and actual repair quality on our lift.',
            },
            {
              q: 'How fast is the payout?',
              a: 'From lift inspection to cash or USDT in hand after the Service Agency takes 1.5–2 hours.',
            },
          ],
        },
      },
    },
  },

  'srochnaya-prodazha-avto': {
    slug: 'srochnaya-prodazha-avto',
    defaultCondition: 'good',
    translations: {
      ru: {
        navLabel: 'Срочная продажа перед вылетом',
        seo: {
          title: 'Срочно продать авто в Батуми за 2 часа перед вылетом | SellPoint Batumi',
          description:
            'Нужно срочно продать машину в Батуми перед вылетом или релокацией? Выкуп за 2 часа, официальное снятие с учета в Service Agency, выплата наличными USD/GEL или USDT.',
          keywords: [
            'срочно продать авто батуми',
            'продать машину в батуми за один день',
            'продать авто в грузии перед вылетом',
            'продать машину в батуми за usdt',
          ],
        },
        hero: {
          badge: 'Сделка за 2 часа • Без доверенностей',
          h1: 'Срочная продажа авто в Батуми перед вылетом.',
          h1Accent: 'Деньги сегодня, учет закрыт.',
          subtitle:
            'Улетаете через 1–3 дня и нет времени ждать покупателя на MyAuto? Не оставляйте машину знакомым по доверенности — официально снимите авто с себя в Service Agency и получите USD или USDT за 2 часа.',
          bullets: [
            {
              title: 'Полное снятие с учета',
              desc: 'Официальное переоформление в МВД — никаких будущих штрафов на ваше имя',
            },
            {
              title: 'Удобная валюта для выезда',
              desc: 'Выплатим чистыми долларами США ($), переводом TBC/BOG или в USDT без комиссии',
            },
            {
              title: 'Ровно 1 встреча',
              desc: 'Приезжаете на СТО CheckPoint в удобный час — через 2 часа вы полностью свободны',
            },
            {
              title: 'Запись заранее к дате вылета',
              desc: 'Можем согласовать цену заранее и провести сделку прямо за день до вашего рейса',
            },
          ],
        },
        scenarios: {
          badge: 'Почему это безопасно',
          title: 'Как спокойно закрыть вопрос с машиной при переезде из Грузии',
          desc: 'Самая частая ошибка релокантов — оставить авто на продажу по доверенности и потом получать штрафы или ждать деньги месяцами.',
          items: [
            {
              tag: 'Горят билеты',
              title: 'Вылет завтра или на этой неделе',
              desc: 'Оценка по фото за 10 минут, осмотр на подъемнике за 20 минут, переоформление за 40 минут.',
            },
            {
              tag: 'Крипта / Нал',
              title: 'Нужно вывести сумму в USDT или USD',
              desc: 'Идеально, если вы улетаете в другую страну и не хотите везти пачку лари или терять на обмене.',
            },
            {
              tag: 'Никаких хвостов',
              title: 'Официальный договор и снятие в МВД',
              desc: 'Машина переходит на нас в базе Service Agency в вашем присутствии.',
            },
            {
              tag: 'Без стресса',
              title: 'Одна честная цена без пустых показов',
              desc: 'Тратьте последние дни в Батуми на сборы и близких, а не на перекупщиков на парковках.',
            },
          ],
        },
        faq: {
          title: 'Вопросы по срочной продаже перед отъездом',
          items: [
            {
              q: 'Могу ли я пользоваться машиной до дня вылета, а сдать ее в последний день?',
              a: 'Да! Вы можете приехать на оценку за 2–5 дней до вылета, мы зафиксируем цену и забронируем время сделки за день до вашего рейса.',
            },
            {
              q: 'Выплачиваете ли вы сумму в USDT (TRC-20)?',
              a: 'Да, это один из самых популярных вариантов у релокантов. Перевод приходит на ваш кошелек или биржу прямо в момент подписания документов.',
            },
            {
              q: 'Если я иностранный гражданин (не резидент Грузии), будут ли сложности с продажей?',
              a: 'Никаких сложностей. Если машина оформлена на вас в Грузии, для продажи в Service Agency нужен только ваш загранпаспорт и техпаспорт.',
            },
          ],
        },
      },
      ka: {
        navLabel: 'სასწრაფო გაყიდვა 2 საათში',
        seo: {
          title: 'მანქანის სასწრაფო გაყიდვა ბათუმში 2 საათში | SellPoint Batumi',
          description:
            'გჭირდებათ მანქანის სასწრაფოდ გაყიდვა ბათუმში 1 დღეში? გამოსყიდვა 2 საათში, ოფიციალური გადაფორმება სააგენტოში, თანხა USD / GEL ან USDT.',
          keywords: [
            'მანქანის სასწრაფო გაყიდვა ბათუმში',
            'ავტომობილის ჩაბარება 1 დღეში ბათუმი',
            'მანქანის გამოსყიდვა ბათუმი დღესვე',
          ],
        },
        hero: {
          badge: 'გარიგება 2 საათში • მინდობილობის გარეშე',
          h1: 'მანქანის სასწრაფო გაყიდვა ბათუმში.',
          h1Accent: 'თანხა დღესვე, გადაფორმება ადგილზე.',
          subtitle:
            'გეჩქარებათ გამგზავრება ან თანხა დღესვე გჭირდებათ? ნუ დატოვებთ მანქანას მინდობილობით — ოფიციალურად გადააფორმეთ შსს-ს სააგენტოში და მიიღეთ USD, GEL ან USDT 2 საათში.',
          bullets: [
            {
              title: 'ოფიციალური გადაფორმება',
              desc: 'მანქანა იხსნება თქვენი სახელიდან — მომავალში არანაირი ჯარიმები',
            },
            {
              title: 'ნებისმიერი ვალუტა',
              desc: 'ნაღდი USD ($), GEL (₾), TBC/BOG გადარიცხვა ან USDT საკომისიოს გარეშე',
            },
            {
              title: 'მხოლოდ 1 შეხვედრა',
              desc: 'მობრძანდებით CheckPoint სერვისში — 2 საათში საქმე სრულად დახურულია',
            },
            {
              title: 'წინასწარი ჩაწერა',
              desc: 'შეგვიძლია ფასი წინასწარ შევათანხმოთ და გარიგება გამგზავრების წინა დღეს დავხუროთ',
            },
          ],
        },
        scenarios: {
          badge: 'რატომ არის უსაფრთხო',
          title: 'როგორ გაყიდოთ მანქანა მშვიდად და ზედმეტი სტრესის გარეშე',
          desc: 'ყველა პროცედურა სრულდება ოფიციალურად ერთ დღეში.',
          items: [
            {
              tag: 'დროის ეკონომია',
              title: 'თანხა დღესვე გჭირდებათ',
              desc: '10 წუთში ფასის გაგება, 20 წუთში შემოწმება, 40 წუთში გადაფორმება.',
            },
            {
              tag: 'ნაღდი / USDT',
              title: 'მოქნილი ანგარიშსწორება',
              desc: 'აირჩიეთ დოლარი, ლარი, საბანკო გადარიცხვა ან კრიპტოვალუტა.',
            },
            {
              tag: 'სუფთა საბუთები',
              title: 'აღრიცხვიდან სრული მოხსნა',
              desc: 'გადაფორმება ხდება თქვენი თანდასწრებით მომსახურების სააგენტოში.',
            },
            {
              tag: 'სტრესის გარეშე',
              title: 'ერთი შეხვედრა',
              desc: 'არანაირი უაზრო ზარები და გადამყიდველებთან ვაჭრობა.',
            },
          ],
        },
        faq: {
          title: 'კითხვები სასწრაფო გაყიდვაზე',
          items: [
            {
              q: 'შემიძლია მანქანა წინასწარ შევაფასო და ფრენის წინა დღეს ჩავაბარო?',
              a: 'დიახ! შეგიძლიათ რამდენიმე დღით ადრე მოხვიდეთ, დავაფიქსიროთ ფასი და ზუსტ დღეს გავაფორმოთ გარიგება.',
            },
            {
              q: 'USDT-ით ანაზღაურება შესაძლებელია?',
              a: 'დიახ, USDT (TRC-20 / BEP-20) გადარიცხვა ხდება მომენტალურად საბუთების ხელმოწერისას.',
            },
            {
              q: 'უცხო ქვეყნის მოქალაქეებს შეუძლიათ გაყიდვა?',
              a: 'დიახ, საჭიროა მხოლოდ თქვენი პასპორტი და ავტომობილის ტექპასპორტი.',
            },
          ],
        },
      },
      en: {
        navLabel: 'Urgent Sale Before Flight',
        seo: {
          title: 'Sell Your Car Urgently in Batumi in 2 Hours Before Flight | SellPoint',
          description:
            'Moving out of Georgia or flying soon? Sell your car in Batumi in 2 hours with official MIA deregistration and instant payout in USD, GEL, or USDT.',
          keywords: [
            'sell car urgently batumi',
            'sell car before leaving georgia',
            'sell car for usdt batumi',
            'instant car sale batumi expats',
          ],
        },
        hero: {
          badge: '2-Hour Deal • No Power of Attorney',
          h1: 'Urgent Car Sale in Batumi Before Your Flight.',
          h1Accent: 'Cash today, title cleared.',
          subtitle:
            'Flying out in 1–3 days and no time for MyAuto? Do not leave your car with acquaintances on a power of attorney — officially deregister it at MIA Service Agency and get USD or USDT in 2 hours.',
          bullets: [
            {
              title: 'Full Official Deregistration',
              desc: 'Ownership transfers at MIA Service Agency in your presence — zero future fines in your name',
            },
            {
              title: 'Travel-Friendly Payout',
              desc: 'Clean US Dollar bills ($), TBC/BOG transfer, or zero-fee USDT (TRC-20)',
            },
            {
              title: 'Just One Appointment',
              desc: 'Arrive at CheckPoint workshop at your chosen hour — fully done in 2 hours',
            },
            {
              title: 'Pre-Book Your Departure Date',
              desc: 'Get appraised a few days early, keep driving, and hand over the car the day before your flight',
            },
          ],
        },
        scenarios: {
          badge: 'Built for Expats & Locals',
          title: 'Close the car chapter cleanly before relocating',
          desc: 'Leaving a car on consignment or power of attorney often leads to fines and months of waiting. Close it officially in 2 hours.',
          items: [
            {
              tag: 'Tight Schedule',
              title: 'Flight Tomorrow or This Week',
              desc: '10-minute photo quote, 20-minute lift inspection, 40-minute title transfer.',
            },
            {
              tag: 'USDT / USD',
              title: 'Need Funds in USD or Crypto',
              desc: 'Ideal when relocating abroad so you avoid carrying GEL or losing on exchange rates.',
            },
            {
              tag: 'Zero Liability',
              title: 'Official MIA Title Transfer',
              desc: 'The vehicle is legally removed from your name at the Service Agency.',
            },
            {
              tag: 'Stress-Free',
              title: 'One Fair Price, Zero Haggling',
              desc: 'Spend your last days in Batumi packing and saying goodbye, not meeting random flippers.',
            },
          ],
        },
        faq: {
          title: 'FAQ on Urgent Relocation Sales',
          items: [
            {
              q: 'Can I keep driving my car until the day before my flight?',
              a: 'Yes! Visit CheckPoint 2–5 days before departure to lock in the price, and we will schedule the final handover right before your flight.',
            },
            {
              q: 'Do you pay in USDT?',
              a: 'Yes, USDT (TRC-20 / BEP-20) is one of the most popular payout options among expats, transferred immediately upon signing.',
            },
            {
              q: 'Can non-residents / expats sell their car easily in Georgia?',
              a: 'Yes. If the car is registered in your name in Georgia, all you need at the Service Agency is your foreign passport and the vehicle registration card.',
            },
          ],
        },
      },
    },
  },
}

export function isLandingSlug(slug: string): slug is LandingSlug {
  return (LANDING_SLUGS as readonly string[]).includes(slug)
}

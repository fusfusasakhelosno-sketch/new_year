/* აპლიკაციის ტექსტური და ილუსტრაციული მონაცემები */
const REGION_ICONS = {
  hospitality: `
    <svg viewBox="0 0 80 80" width="68" height="68">
      <circle cx="40" cy="40" r="26" fill="#E8F3EC" stroke="#1E5631" stroke-width="2.5"/>
      <path d="M26 44 Q40 56 54 44" stroke="#C83E3B" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="32" cy="34" r="4" fill="#E5A93C"/>
      <circle cx="48" cy="34" r="4" fill="#E5A93C"/>
    </svg>
  `,
  chichilaki: `
    <svg viewBox="0 0 80 80" width="68" height="68">
      <rect x="30" y="64" width="20" height="6" rx="3" fill="#8B5A2B"/>
      <polygon points="40,14 20,64 60,64" fill="#F5E4C3" stroke="#D2A66D" stroke-width="2.5"/>
      <circle cx="36" cy="36" r="3.5" fill="#C83E3B"/>
      <circle cx="45" cy="48" r="3.5" fill="#C83E3B"/>
      <ellipse cx="33" cy="52" rx="4.5" ry="2.5" fill="#1E5631"/>
    </svg>
  `,
  mountain: `
    <svg viewBox="0 0 80 80" width="68" height="68">
      <polygon points="12,62 34,24 54,62" fill="#DCE9E0" stroke="#1E5631" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="34,62 52,30 68,62" fill="#EEF6F2" stroke="#1E5631" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="56" cy="22" r="6" fill="#E5A93C"/>
    </svg>
  `,
  feast: `
    <svg viewBox="0 0 80 80" width="68" height="68">
      <rect x="14" y="42" width="52" height="18" rx="9" fill="#FDF5E6" stroke="#E5A93C" stroke-width="2.5"/>
      <polygon points="24,48 36,36 46,48 34,56" fill="#E5A93C" stroke="#B57B18" stroke-width="1.5"/>
      <polygon points="42,46 54,34 62,46 50,55" fill="#E5A93C" stroke="#B57B18" stroke-width="1.5"/>
      <circle cx="40" cy="24" r="8" fill="#C83E3B"/>
    </svg>
  `,
  vine: `
    <svg viewBox="0 0 80 80" width="68" height="68">
      <circle cx="32" cy="36" r="8" fill="#7AC358" stroke="#1E5631" stroke-width="2"/>
      <circle cx="48" cy="36" r="8" fill="#7AC358" stroke="#1E5631" stroke-width="2"/>
      <circle cx="40" cy="50" r="8" fill="#7AC358" stroke="#1E5631" stroke-width="2"/>
      <path d="M40 24 Q46 14 54 18" stroke="#8B5A2B" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>
  `
};

const GEORGIA_REGIONS_FULL = [
  {
    id: 'abkhazia',
    name: 'აფხაზეთი',
    subtitle: 'ჩრდილო-დასავლეთ საქართველო',
    x: 92, y: 56, labelX: 92, labelY: 46,
    tradition: 'ახალ წელს ოჯახში სტუმართმოყვარეობითა და სიმშვიდის სურვილით ხვდებიან. სადღესასწაულო სუფრაზე განსაკუთრებული ადგილი უჭირავს ტრადიციულ ნუგბარსა და ოჯახის კეთილდღეობის დალოცვას.',
    mascotPraise: 'ეკო: აფხაზეთში ახალ წელს ოჯახური სითბოთი და სიმშვიდის სურვილით ხვდებიან!',
    svg: REGION_ICONS.hospitality
  },
  {
    id: 'samegrelo',
    name: 'სამეგრელო',
    subtitle: 'დასავლეთ საქართველო • კალანდა',
    x: 152, y: 120, labelX: 118, labelY: 114,
    tradition: 'სამეგრელოში ახალ წელს მეკვლეს, კალანდასა და ჩიჩილაკს დიდი მნიშვნელობა აქვს. დილით ოჯახის წევრები ერთმანეთს ბარაქას, ჯანმრთელობასა და ხვავს უსურვებენ.',
    mascotPraise: 'ბითი: სამეგრელოში კალანდას ლამაზი ჩიჩილაკითა და მეკვლის დალოცვით ეგებებიან!',
    svg: REGION_ICONS.chichilaki
  },
  {
    id: 'svaneti',
    name: 'სვანეთი',
    subtitle: 'მაღალმთიანი საქართველო',
    x: 196, y: 74, labelX: 196, labelY: 64,
    tradition: 'მაღალმთიან სვანეთში ახალი წელი კოშკების, ოჯახის სიმტკიცისა და ზამთრის სუსხში სითბოს შენარჩუნების სიმბოლოა. სადღესასწაულო რიტუალებში მნიშვნელოვანია კეთილი მეკვლის შემოსვლა და სალოცავების დალოცვა.',
    mascotPraise: 'ეკო: მაღალმთიან სვანეთში ზამთრის სუსხს ოჯახური სითბო და მეკვლის სიკეთე ათბობს!',
    svg: REGION_ICONS.mountain
  },
  {
    id: 'guria',
    name: 'გურია',
    subtitle: 'დასავლეთ საქართველო • კალანდა',
    x: 152, y: 158, labelX: 116, labelY: 154,
    tradition: 'გურიაში ახალი წლის მთავარი სიმბოლო მორთული ჩიჩილაკი და ღორის თავის კვერულია. კალანდის ღამეს ოჯახები სიმღერით, სიხარულითა და ბარაქის სურვილით ხვდებიან.',
    mascotPraise: 'ბითი: გურიაში კალანდა სიმღერით, სიხარულითა და მორთული ჩიჩილაკით აღინიშნება!',
    svg: REGION_ICONS.chichilaki
  },
  {
    id: 'adjara',
    name: 'აჭარა',
    subtitle: 'ზღვისპირა და მთიანი აჭარა',
    x: 146, y: 186, labelX: 114, labelY: 184,
    tradition: 'აჭარაში ახალ წელს სადღესასწაულო ტკბილეულით, ხილითა და თბილი ოჯახური შეკრებით აღნიშნავენ. მასპინძლები სტუმრებსა და მეზობლებს სიუხვეს, მშვიდობასა და ბედნიერ წელს უსურვებენ.',
    mascotPraise: 'ეკო: აჭარაში სადღესასწაულო სუფრა ხილითა და ტკბილეულით ივსება!',
    svg: REGION_ICONS.feast
  },
  {
    id: 'imereti',
    name: 'იმერეთი',
    subtitle: 'დასავლეთ საქართველო',
    x: 222, y: 146, labelX: 222, labelY: 136,
    tradition: 'იმერეთში საახალწლო სუფრა ტრადიციული კერძებით, ნიგვზიანი ნუგბარითა და გულთბილი დალოცვით ივსება. ახალი წლის პირველი დღე სტუმრიანობით, მხიარულებითა და კეთილი სურვილებით გამოირჩევა.',
    mascotPraise: 'ბითი: იმერეთში ახალი წელი სტუმრიანობითა და გულთბილი დალოცვით გამოირჩევა!',
    svg: REGION_ICONS.feast
  },
  {
    id: 'racha',
    name: 'რაჭა',
    subtitle: 'მთიანი დასავლეთი',
    x: 242, y: 102, labelX: 252, labelY: 90,
    tradition: 'რაჭაში ახალი წელი მშვიდ, ტრადიციულ და ოჯახურ გარემოში სრულდება. სადღესასწაულო სუფრას ამშვენებს ადგილობრივი ნუგბარი, ღვინო და მთის კუთხისთვის დამახასიათებელი გულწრფელი დალოცვა.',
    mascotPraise: 'ეკო: რაჭაში მშვიდ და ოჯახურ გარემოში გულწრფელი დალოცვით ხვდებიან ახალ წელს!',
    svg: REGION_ICONS.mountain
  },
  {
    id: 'lechkhumi',
    name: 'ლეჩხუმი',
    subtitle: 'მთიანი დასავლეთი',
    x: 194, y: 110, labelX: 194, labelY: 98,
    tradition: 'ლეჩხუმში საახალწლოდ განსაკუთრებულ მნიშვნელობას ანიჭებენ ვაზის, მოსავლისა და ოჯახის ბარაქის დალოცვას. ახალ წელს სიხარულითა და მეზობლური სითბოთი ხვდებიან.',
    mascotPraise: 'ბითი: ლეჩხუმში ვაზისა და უხვი მოსავლის დალოცვა მთავარი ტრადიციაა!',
    svg: REGION_ICONS.vine
  },
  {
    id: 'samtskhe-javakheti',
    name: 'სამცხე-ჯავახეთი',
    subtitle: 'სამხრეთ საქართველო',
    x: 236, y: 204, labelX: 240, labelY: 194,
    tradition: 'სამცხე-ჯავახეთში საახალწლო ტრადიციებში შერწყმულია მესხური სტუმართმოყვარეობა და ოჯახური კერიის სითბო. ახალი წლის დადგომას მოსავლიანობის, სიმშვიდისა და კეთილდღეობის სურვილით აღნიშნავენ.',
    mascotPraise: 'ეკო: მესხური სტუმართმოყვარეობა და კერიის სითბო ახალ წელს განსაკუთრებულს ხდის!',
    svg: REGION_ICONS.hospitality
  },
  {
    id: 'shida-kartli',
    name: 'შიდა ქართლი',
    subtitle: 'ცენტრალური საქართველო',
    x: 298, y: 148, labelX: 298, labelY: 138,
    tradition: 'შიდა ქართლში ახალი წლის მთავარი სურვილი ბარაქა, ხვავი და ოჯახის ერთიანობაა. ტრადიციული მეკვლე ტკბილეულითა და კეთილი სიტყვებით ლოცავს სახლს.',
    mascotPraise: 'ბითი: შიდა ქართლში მეკვლეს ტკბილეული და კეთილი სიტყვები შეაქვს სახლში!',
    svg: REGION_ICONS.feast
  },
  {
    id: 'kvemo-kartli',
    name: 'ქვემო ქართლი',
    subtitle: 'სამხრეთ-აღმოსავლეთ საქართველო',
    x: 328, y: 212, labelX: 332, labelY: 202,
    tradition: 'ქვემო ქართლში ახალ წელს მრავალფეროვანი სადღესასწაულო სუფრითა და მეზობლური სითბოთი ხვდებიან. ადამიანები ერთმანეთს მშვიდობას, კეთილდღეობასა და წარმატებულ წელს უსურვებენ.',
    mascotPraise: 'ეკო: ქვემო ქართლში მეზობლური სითბო და კეთილი სურვილები ყველას აერთიანებს!',
    svg: REGION_ICONS.hospitality
  },
  {
    id: 'kakheti',
    name: 'კახეთი',
    subtitle: 'აღმოსავლეთ საქართველო',
    x: 434, y: 180, labelX: 434, labelY: 170,
    tradition: 'კახეთში ახალი წელი ვაზის, ღვინისა და უხვი მოსავლის სადღეგრძელოთი და ტრადიციული ტკბილეულით აღინიშნება. ოჯახებში სჯერათ, რომ ახალი წლის ღამის სიუხვე მთელ წელს გაჰყვება.',
    mascotPraise: 'ბითი: კახეთში ვაზისა და უხვი მოსავლის სურვილი მთავარი სადღეგრძელოა!',
    svg: REGION_ICONS.vine
  },
  {
    id: 'mtiuleti',
    name: 'მთიულეთი',
    subtitle: 'მაღალმთიანი აღმოსავლეთი',
    x: 320, y: 114, labelX: 296, labelY: 106,
    tradition: 'მთიულეთში საახალწლოდ მთის მკაცრ სილამაზეს ოჯახის სითბო და მეგობრული დალოცვა უპირისპირდება. ტრადიციულ სუფრაზე განსაკუთრებული ადგილი აქვს სიმშვიდისა და მშვიდობის სურვილს.',
    mascotPraise: 'ეკო: მთიულეთში თოვლიან მთებს მეგობრული დალოცვა და სითბო ალამაზებს!',
    svg: REGION_ICONS.mountain
  },
  {
    id: 'khevsureti',
    name: 'ხევსურეთი',
    subtitle: 'მაღალმთიანი აღმოსავლეთი',
    x: 368, y: 94, labelX: 374, labelY: 84,
    tradition: 'ხევსურეთში ახალი წელი გამძლეობის, ღირსებისა და სალოცავების დაცვის სიმბოლოა. მთის ოჯახებში ახალ წელს ვაჟკაცობის, ერთგულებისა და კეთილი მომავლის სურვილით ხვდებიან.',
    mascotPraise: 'ბითი: ხევსურეთში ახალ წელს ერთგულებისა და კეთილი მომავლის სურვილით ეგებებიან!',
    svg: REGION_ICONS.mountain
  },
  {
    id: 'tusheti',
    name: 'თუშეთი',
    subtitle: 'მაღალმთიანი აღმოსავლეთი',
    x: 408, y: 116, labelX: 422, labelY: 106,
    tradition: 'თუშეთში საახალწლო ტრადიციები მწყემსურ ყოფას, კოშკების კულტურასა და სივრცის თავისუფლებას უკავშირდება. სურვილები ყოველთვის მშვიდობას, ჯანმრთელობასა და ბარაქას ეძღვნება.',
    mascotPraise: 'ეკო: თუშეთში მშვიდობას, ჯანმრთელობასა და ბარაქას უსურვებენ ერთმანეთს!',
    svg: REGION_ICONS.mountain
  },
  {
    id: 'khevi',
    name: 'ხევი',
    subtitle: 'მაღალმთიანი ჩრდილოეთი',
    x: 330, y: 88, labelX: 320, labelY: 78,
    tradition: 'ხევში ახალ წელს მთის წეს-ჩვეულებების პატივისცემითა და ოჯახის კეთილდღეობის დალოცვით აღნიშნავენ. სჯერათ, რომ კეთილი მეკვლის კვალი წელს წარმატებას მოიტანს.',
    mascotPraise: 'ბითი: ხევში კეთილი მეკვლის კვალს მთელი წლის წარმატება მოაქვს!',
    svg: REGION_ICONS.mountain
  },
  {
    id: 'pshav-khevsureti',
    name: 'ფშავი',
    subtitle: 'მაღალმთიანი აღმოსავლეთი',
    x: 356, y: 120, labelX: 364, labelY: 132,
    tradition: 'ფშავში ახალი წელი ბუნებასთან ჰარმონიის, სტუმართმოყვარეობისა და კეთილი სიტყვის დღესასწაულია. ოჯახებში ერთმანეთს სიმშვიდეს, სიხარულსა და ბარაქას უსურვებენ.',
    mascotPraise: 'ეკო: ფშავში ბუნებასთან ჰარმონია და კეთილი სიტყვა ყველაზე მეტად ფასობს!',
    svg: REGION_ICONS.hospitality
  },
  {
    id: 'erusheti',
    name: 'ერუშეთი',
    subtitle: 'ისტორიული სამხრეთ-დასავლეთი',
    x: 178, y: 224, labelX: 186, labelY: 236,
    tradition: 'ერუშეთში საახალწლოდ ტრადიციული კუთხური წესების გახსენება და ოჯახური სითბო წამყვანია. სურვილები კეთილდღეობას, სიმშვიდესა და მშვიდ ცას უკავშირდება.',
    mascotPraise: 'ბითი: ერუშეთის ტრადიციებში სიმშვიდე და ოჯახური სითბო მთავარია!',
    svg: REGION_ICONS.hospitality
  },
  {
    id: 'klarjeti',
    name: 'კლარჯეთი',
    subtitle: 'ისტორიული სამხრეთ-დასავლეთი',
    x: 96, y: 214, labelX: 84, labelY: 204,
    tradition: 'კლარჯეთის საახალწლო ტრადიციების გახსენება ისტორიული კუთხის კულტურული მემკვიდრეობის პატივისცემას უკავშირდება. სურვილებში მთავარია ერთობა, მშვიდობა და კეთილი ხსოვნა.',
    mascotPraise: 'ეკო: კლარჯეთის გახსენება ისტორიული მემკვიდრეობისა და ერთობის სიმბოლოა!',
    svg: REGION_ICONS.mountain
  },
  {
    id: 'tao',
    name: 'ტაო',
    subtitle: 'ისტორიული სამხრეთ-დასავლეთი',
    x: 138, y: 240, labelX: 134, labelY: 252,
    tradition: 'ტაოს ტრადიციების გახსენებისას განსაკუთრებით ფასდება ისტორიული მეხსიერება და კულტურული სითბო. საახალწლო სურვილი სიმშვიდეს, კეთილდღეობასა და მომავლის რწმენას ეფუძნება.',
    mascotPraise: 'ბითი: ტაოს ტრადიციებში ისტორიული მეხსიერება და მომავლის რწმენა ცოცხლობს!',
    svg: REGION_ICONS.mountain
  }
];

const APP_DATA = {
  regions: GEORGIA_REGIONS_FULL.map((r) => ({
    id: r.id,
    shortName: r.name,
    subtitle: r.subtitle,
    title: r.name,
    desc: r.tradition,
    mascotPraise: r.mascotPraise,
    pin: { x: r.x, y: r.y, labelX: r.labelX, labelY: r.labelY },
    svg: r.svg
  })),

  countries: [
    {
      id: 'spain',
      name: 'ესპანეთი',
      tradition: '12 ყურძნის მარცვალი',
      youtubeId: '-jNjjwHZ5iI',
      youtubeUrl: 'https://www.youtube.com/watch?v=-jNjjwHZ5iI',
      desc: 'შუაღამის საათის ყოველ დარეკვაზე თითო ყურძნის მარცვალს ჭამენ, რომ 12-ვე თვე ბედნიერი და წარმატებული იყოს.',
      iconSvg: `
        <svg viewBox="0 0 80 60" width="76" height="56">
          <circle cx="30" cy="24" r="8" fill="#8CD762" stroke="#FDF8F2" stroke-width="2"/>
          <circle cx="44" cy="24" r="8" fill="#8CD762" stroke="#FDF8F2" stroke-width="2"/>
          <circle cx="37" cy="36" r="8" fill="#8CD762" stroke="#FDF8F2" stroke-width="2"/>
          <circle cx="51" cy="36" r="8" fill="#8CD762" stroke="#FDF8F2" stroke-width="2"/>
          <path d="M38 14 Q42 8 48 10" stroke="#E5A93C" stroke-width="3" fill="none" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'japan',
      name: 'იაპონია',
      tradition: '108 ზარის რეკვა',
      youtubeId: 'c5Cp-kwiZdQ',
      youtubeUrl: 'https://www.youtube.com/watch?v=c5Cp-kwiZdQ',
      desc: 'ტაძრებში ზარს 108-ჯერ რეკავენ, რომ ადამიანებმა ძველ წელს დაუტოვონ სიბრაზე, სიზარმაცე და ცუდი ფიქრები.',
      iconSvg: `
        <svg viewBox="0 0 80 60" width="76" height="56">
          <path d="M26 44 C26 20, 54 20, 54 44 Z" fill="#E5A93C" stroke="#FDF8F2" stroke-width="2.5"/>
          <rect x="22" y="44" width="36" height="6" rx="3" fill="#FDF8F2"/>
          <circle cx="40" cy="16" r="4" fill="#FDF8F2"/>
        </svg>
      `
    },
    {
      id: 'denmark',
      name: 'დანია',
      tradition: 'თეფშების დამტვრევა',
      youtubeId: 'b8ENbvWAyRw',
      youtubeUrl: 'https://www.youtube.com/shorts/b8ENbvWAyRw',
      desc: 'მეგობრების კართან ძველ თეფშებს ამტვრევენ — რაც მეტი ნამსხვრევია დილით, მით მეტი ერთგული მეგობარი გყავს.',
      iconSvg: `
        <svg viewBox="0 0 80 60" width="76" height="56">
          <circle cx="40" cy="31" r="19" fill="#FDF8F2"/>
          <path d="M36 14 L42 29 L33 44" stroke="#1E5631" stroke-width="2.8" fill="none" stroke-linecap="round"/>
          <circle cx="40" cy="31" r="11" fill="none" stroke="#C83E3B" stroke-width="2"/>
        </svg>
      `
    },
    {
      id: 'scotland',
      name: 'შოტლანდია',
      tradition: 'ჰოგმანაი და „პირველი ფეხი“',
      youtubeId: 'SY--d5KTKvk',
      youtubeUrl: 'https://www.youtube.com/watch?v=SY--d5KTKvk',
      desc: 'ჰგავს ქართულ მეკვლეობას! პირველ სტუმარს სახლში იღბალი, ქვანახშირი (სითბოსთვის) და ტკბილი კექსი შეაქვს.',
      iconSvg: `
        <svg viewBox="0 0 80 60" width="76" height="56">
          <rect x="22" y="24" width="36" height="22" rx="6" fill="#E5A93C" stroke="#FDF8F2" stroke-width="2"/>
          <path d="M22 30 Q40 20 58 30" fill="#FDF8F2"/>
          <circle cx="34" cy="24" r="3" fill="#C83E3B"/>
          <circle cx="46" cy="24" r="3" fill="#C83E3B"/>
        </svg>
      `
    },
    {
      id: 'brazil',
      name: 'ბრაზილია',
      tradition: 'თეთრი სამოსი და 7 ტალღა',
      youtubeId: 'J_m-r49U55A',
      youtubeUrl: 'https://www.youtube.com/shorts/J_m-r49U55A',
      desc: 'ზაფხულის ახალ წელს სანაპიროზე თეთრ ტანსაცმელში ხვდებიან და ოკეანის 7 ტალღას ახტებიან სურვილების ჩასაფიქრებლად.',
      iconSvg: `
        <svg viewBox="0 0 80 60" width="76" height="56">
          <path d="M12 36 Q22 26 32 36 T52 36 T72 36" stroke="#FDF8F2" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <path d="M12 46 Q22 36 32 46 T52 46 T72 46" stroke="#9EE0FF" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <circle cx="40" cy="18" r="8" fill="#E5A93C"/>
        </svg>
      `
    },
    {
      id: 'china',
      name: 'ჩინეთი',
      tradition: 'წითელი ფარნები და დრაკონის ცეკვა',
      youtubeId: 'YRTkqjUTisY',
      youtubeUrl: 'https://www.youtube.com/shorts/YRTkqjUTisY',
      desc: 'წითელი ფერი იღბლისა და დაცვის სიმბოლოა, ბავშვებს კი კეთილ სურვილებს წითელ კონვერტებში (ჰონგბაო) ჩუქნიან.',
      iconSvg: `
        <svg viewBox="0 0 80 60" width="76" height="56">
          <ellipse cx="40" cy="31" rx="16" ry="18" fill="#C83E3B" stroke="#E5A93C" stroke-width="2.5"/>
          <rect x="33" y="10" width="14" height="4" rx="2" fill="#E5A93C"/>
          <rect x="33" y="48" width="14" height="4" rx="2" fill="#E5A93C"/>
          <line x1="40" y1="52" x2="40" y2="58" stroke="#E5A93C" stroke-width="2.5"/>
        </svg>
      `
    }
  ],

  matchPairs: [
    { id: 'geo', left: 'ჩიჩილაკი', right: 'საქართველო' },
    { id: 'jpn', left: '108 ზარი', right: 'იაპონია' },
    { id: 'den', left: 'თეფშების დამტვრევა', right: 'დანია' },
    { id: 'sco', left: 'პირველი ფეხი', right: 'შოტლანდია' },
    { id: 'bra', left: '7 ტალღა', right: 'ბრაზილია' }
  ],

  quizQuestions: [
    {
      q: '1. რომელი ქვეყნის ტრადიცია ჰგავს ყველაზე მეტად ქართველ მეკვლეს?',
      options: [
        'შოტლანდია — „პირველი ფეხი“',
        'ბრაზილია — 7 ტალღაზე გადახტომა',
        'დანია — თეფშების დამტვრევა'
      ],
      correct: 0,
      explanation: 'მართალია! შოტლანდიაშიც პირველ სტუმარს სახლში იღბალი, სითბო და ტკბილეული შეაქვს.'
    },
    {
      q: '2. რატომ ჭამენ საქართველოში გოზინაყს და ესპანეთში ყურძენს?',
      options: [
        'რომ ზამთარში არ შესცივდეთ',
        'რომ მთელი წელი ტკბილი და ბედნიერი იყოს',
        'რომ ძველი თეფშები არ გატყდეს'
      ],
      correct: 1,
      explanation: 'ზუსტად ასეა! ტკბილი ნიგოზი და ყურძენი ბედნიერი და სიკეთით სავსე წლის სიმბოლოა.'
    },
    {
      q: '3. რა საერთო აზრი აქვს იაპონიაში 108 ზარის რეკვასა და გურიაში ჩიჩილაკის დაწვას?',
      options: [
        'ძველი წლის დარდისა და ცუდი ფიქრების გატანება',
        'საახალწლო საჩუქრების დამალვა',
        'სტუმრების თოვლში მოპატიჟება'
      ],
      correct: 0,
      explanation: 'ყოჩაღ! ორივე ტრადიციით ადამიანები ძველ წელს ტოვებენ წყენას და სუფთა გულით ხვდებიან ახალს.'
    },
    {
      q: '4. რას გვასწავლის დანიაში თეფშების დამტვრევა და საქართველოში სტუმრიანობა?',
      options: [
        'რომ ახალ წელს მეგობრები და მეზობლები ერთმანეთს სიხარულს უზიარებენ',
        'რომ ახალი წელი მხოლოდ მარტო უნდა აღნიშნო',
        'რომ ძველი ნივთები არავის სჭირდება'
      ],
      correct: 0,
      explanation: 'ზუსტად ასეა! დანიაშიც და საქართველოშიც ახალი წელი ერთგული მეგობრებისა და თბილი ურთიერთობების დღესასწაულია.'
    },
    {
      q: '5. რა აერთიანებს ბრაზილიაში 7 ტალღაზე გადახტომას, ჩინურ წითელ კონვერტებსა და რაჭულ მონეტიან ბაჭულს?',
      options: [
        'ყველა ტრადიციით ადამიანები იღბალს, სურვილების ასრულებასა და სიხარულს იბედებენ',
        'ყველა ეს წესი მხოლოდ ზღვის სანაპიროზე სრულდება',
        'ყველგან ერთნაირ საჭმელს აცხობენ'
      ],
      correct: 0,
      explanation: 'ყოჩაღ! ზღვის ტალღები, წითელი კონვერტი და მონეტიანი ბაჭული კეთილი სურვილებისა და იღბლის სიმბოლოებია.'
    }
  ]
};

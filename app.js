
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var view = document.getElementById('view');
  var booted = false;

  var io = new IntersectionObserver(function(en){
    en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12});

  var IMG = {
    cello:"https://thumbs.dreamstime.com/b/young-musician-practicing-cello-home-comfortable-setting-using-proper-technique-plays-seated-well-lit-room-390175086.jpg",
    prod:"media/prod%20boy.webp",
    desk:"https://static.vecteezy.com/system/resources/thumbnails/066/029/785/small/detailed-view-of-a-mixing-console-in-a-professional-recording-studio-with-warm-lighting-photo.jpeg",
    ballet:"media/ballet%20girl.jpg",
    stage:"https://www.shutterstock.com/image-photo/portrait-handsome-young-man-singing-260nw-2545012379.jpg",
    trumpet:"https://wyntonmarsalis.org/images/made/images/gallery/2016/august/marciac2016/youngstars1/_resized/IMG_9393_1200_799_90auto.jpg",
    press:"https://images.squarespace-cdn.com/content/v1/5292a811e4b00ad10e74997a/e42adf78-df34-4e5e-8d51-48e235180a0a/letterpress-printmaking-workshop-team-building.jpg",
    tablet:"media/comic%20boy.jpg",
    piano:"media/piano%20girl.jpg",
    studio:"https://studiomuseum.imgix.net/images/1ETW22025_Manarworkshop_VD-13.jpg?auto=format,compress&fit=max&w=1200",
    group:"media/children%20worshipping.jpeg",
    gear:"https://www.positive.news/wp-content/uploads/2025/11/DSC_2705-scaled-1500x0-c-default.jpg",
    law:"https://thumbs.dreamstime.com/b/law-office-interior-wooden-furniture-desk-chair-bookshelves-filled-old-books-lawyer-cabinet-workspace-vintage-style-367384768.jpg",
    board:"https://fargowoodworks.com/wp-content/uploads/2026/05/long-black-walnut-conference-table-twelve-refined-law-fargo-woodworks-1024x572.webp"
  };

  var ARTISTS = {
    idris:{ name:"Idris Mensah", age:16, craft:"Production and beat-making", city:"Peckham, London", months:14, raised:1840, goal:2400,
      img:IMG.prod, alt:"A music producer working at a laptop in a recording studio",
      blurb:"Builds beats on a borrowed laptop that overheats after forty minutes. Three EPs for local rappers and a short film score already behind him.",
      intro:"Idris builds beats on a borrowed laptop that overheats after forty minutes. He has produced three EPs for local rappers and scored a short film for a youth theatre. The grant buys a rebuilt desktop, an interface and a monitored room share at a local studio so he can mix at volume instead of on headphones.",
      next:"A self-produced nine-track project with two paid session players — the first time he works with musicians rather than samples.",
      mentor:"Ruth Adeyemi, producer and mix engineer",
      budget:[["Rebuilt desktop, 32GB, quiet case",900],["Audio interface",260],["12 hours monitored studio, booked",540],["Two session players, three days",700]],
      timeline:[["Month 2","Build delivered and studio induction completed"],["Month 6","First three tracks cut with session players"],["Month 11","Mix and master, release through a small label"]],
      quote:"They asked what the work needed. Nobody asked me to prove I deserved it.",
      frames:[IMG.desk,IMG.prod,IMG.studio]
    },
    noor:{ name:"Noor Haddad", age:15, craft:"Ballet", city:"Bradford", months:8, raised:1240, goal:1900,
      img:IMG.ballet, alt:"A young ballet dancer practising in a studio",
      blurb:"Accepted onto a vocational scheme two hours from home. The grant keeps her in the room.",
      intro:"Noor was accepted onto a vocational scheme two hours from home and was close to turning it down over the fare. The grant pays for pointe shoes every eleven weeks and the train that gets her there.",
      next:"A first associate placement, and a second pair of shoes fitted properly rather than handed down.",
      mentor:"Adele Marsh, former soloist",
      budget:[["Pointe shoes, five pairs",425],["Travel, eight months",780],["Private coaching, 20 hours",695]],
      timeline:[["Month 1","Travel card issued, shoes fitted"],["Month 4","Associate placement confirmed"],["Month 8","End-of-year assessment"]],
      quote:"I stopped counting the fare and started counting the classes.",
      frames:[IMG.ballet,IMG.stage]
    },
    callum:{ name:"Callum Reid", age:17, craft:"Jazz trumpet", city:"Glasgow", months:24, raised:2010, goal:2200,
      img:IMG.trumpet, alt:"A young trumpet player in a rehearsal room",
      blurb:"Holds the lead chair in a youth jazz orchestra and sits in with two professional quartets.",
      intro:"Callum holds the lead chair in a youth jazz orchestra and is regularly asked to sit in with two professional quartets. He has been playing on a school instrument with a sticking second valve. The grant covers a used Bach strad and fortnightly lessons with a working player.",
      next:"Conservatoire audition in the autumn, and his first paid function work.",
      mentor:"Ewan Blyth, trumpeter",
      budget:[["Used Bach Stradivarius",1450],["Twenty lessons",600],["Mouthpieces and service",150]],
      timeline:[["Month 1","Instrument sourced and bought"],["Month 9","First paid function"],["Month 14","Conservatoire audition"]],
      quote:"The horn was the difference between being heard and being forgiven.",
      frames:[IMG.trumpet,IMG.group]
    },
    ada:{ name:"Ada Whitcombe", age:18, craft:"Printmaking", city:"Bristol", months:6, raised:640, goal:1500,
      img:IMG.press, alt:"Hands setting metal type in a letterpress workshop",
      blurb:"Runs a small letterpress press out of a shared studio. Works in editions, not one-offs.",
      intro:"Ada runs a small letterpress press from a shared studio and works in editions rather than one-offs. The grant covers paper stock, plate costs and a technician's time for two open-edition runs, plus her share of the studio rent while she is producing.",
      next:"Two open editions of forty, and a first small fair.",
      mentor:"Peter Nyman, letterpress printer",
      budget:[["Paper stock, two runs",480],["Plate and polymer",320],["Technician time",400],["Studio rent contribution",300]],
      timeline:[["Month 1","Stock ordered, plates cut"],["Month 3","First edition pulled"],["Month 6","Fair submission"]],
      quote:"An edition only means something if you can afford the paper.",
      frames:[IMG.press,IMG.studio]
    },
    tomas:{ name:"Tomas Ferreira", age:15, craft:"Illustration", city:"Leeds", months:11, raised:1120, goal:1350,
      img:IMG.tablet, alt:"Portrait of a young illustrator",
      blurb:"Draws long-form comics about his family's move to England. Working in panels, not single images.",
      intro:"Tomas draws long-form comics about his family's move to England, in panels, with a patience well beyond his age. He has been working on a five-year-old tablet with a dead pressure strip. The grant covers a pressure-sensitive tablet and a mentorship with a published cartoonist.",
      next:"A thirty-page first chapter, and a table at a small press fair.",
      mentor:"Ines Cardoso, cartoonist",
      budget:[["Pressure-sensitive tablet",480],["Twelve mentor sessions",800],["Printing, first chapter",70]],
      timeline:[["Month 1","Tablet delivered, mentor matched"],["Month 5","Chapter one thumbnailed"],["Month 11","Printed and tabled"]],
      quote:"The pen has to know how hard I press. Mine stopped knowing.",
      frames:[IMG.tablet,IMG.studio]
    },
    elena:{ name:"Elena Vasquez", age:14, craft:"Piano", city:"Cardiff", months:4, raised:380, goal:1100,
      img:IMG.piano, alt:"A young pianist practising on a grand piano",
      blurb:"Plays in a county youth orchestra on a school upright with three dead keys.",
      intro:"Elena plays in a county youth orchestra and practises on a school upright with three dead keys in the top octave. The grant contributes to a fractional-size loan piano of proper quality, a technician's tuning each term, and an adjustable bench.",
      next:"A first solo spot in the youth orchestra's spring programme.",
      mentor:"Gwen Llewellyn, accompanist",
      budget:[["Loan piano contribution",600],["Three tunings",300],["Adjustable bench",200]],
      timeline:[["Month 1","Piano delivered and tuned"],["Month 3","Solo spot programmed"],["Month 6","Spring concert"]],
      quote:"Three dead keys teach you to avoid them. Then you need them.",
      frames:[IMG.piano,IMG.cello]
    }
  };
  var ORDER = ["idris","noor","callum","ada","tomas","elena"];

  var PROGRAMS = [
    {t:"Instrument and equipment library", d:"A lending library of orchestral strings, brass, amps, interfaces and cameras. Loans run for a school year and renew while the student is still playing. Nothing is sold on.", c:"\u00A3180 per loan", n:"412 loans to date", unit:180},
    {t:"Studio hours", d:"Block-booked time at six partner studios for recording, mixing and rehearsal. Students book three-hour blocks and keep all masters and stems.", c:"\u00A345 per block", n:"1,960 blocks released", unit:45},
    {t:"Travel and audition costs", d:"Train fares, overnight stays and audition fees for vocational schemes, youth orchestras and company auditions outside the student's home city.", c:"\u00A395 average", n:"No cap per student", unit:95},
    {t:"Mentoring", d:"Twelve sessions a year with a working practitioner in the same discipline. Mentors are paid at professional day rates, not in exposure.", c:"\u00A31,100 per pairing", n:"68 pairings active", unit:1100}
  ];

  function money(n){ return "\u00A3" + Math.round(n).toLocaleString("en-GB"); }

  function barHTML(raised, goal){
    var pct = Math.min(100, Math.round(raised / goal * 100));
    return '<div class="bar"><div class="label"><b>' + money(raised) + ' raised</b><span>of ' + money(goal) + '</span></div>' +
      '<div class="track"><div class="fill" data-w="' + pct + '"></div></div></div>';
  }
  function sectionHead(kick, title, note){
    return '<div class="section-head"><div><div class="kicker" style="margin-bottom:10px">' + kick + '</div><h2>' + title + '</h2></div>' +
      (note ? '<p>' + note + '</p>' : '') + '</div>';
  }

  function pageTalent(){
    var lead = ARTISTS.idris;
    var cards = ORDER.filter(function(k){ return k !== "idris"; }).map(function(k, i){
      var a = ARTISTS[k];
      return '<article class="person reveal" data-d="' + ((i % 4) + 1) + '">' +
        '<div class="thumb"><img src="' + a.img + '" alt="' + a.alt + '"></div>' +
        '<div class="body"><div class="craft">' + a.craft + '</div>' +
        '<h3><a href="#/artist/' + k + '">' + a.name + ', ' + a.age + '</a></h3>' +
        '<div class="age">' + a.city + ' &middot; ' + a.months + ' months funded</div>' +
        '<p>' + a.blurb + '</p>' + barHTML(a.raised, a.goal) +
        '<div class="row-actions" style="margin-top:14px"><a class="link" href="#/artist/' + k + '">Open the file</a></div></div></article>';
    }).join("");

    return '<main class="page-anim">' +
      '<section class="band"><div class="hero"><div>' +
        '<div class="kicker">Registered charity 1149 220</div>' +
        '<h1 id="h1">We back young talent before the world notices it.</h1>' +
        '<p class="lead">Meridian pays for the instruments, studios, teachers and materials that turn a promising teenager into a working artist. No competitions. No spectacle. We find the work, fund what it needs, and stay for the years it takes.</p>' +
        '<div class="row-actions"><a class="btn" href="#roster">Meet the cohort</a><a class="btn btn--ghost" href="#/programmes">How funding works</a></div>' +
      '</div><figure class="figure reveal" data-d="2"><img src="' + IMG.cello + '" alt="A young cellist practising in a bright room"><figcaption>Practice room, Manchester</figcaption></figure></div></section>' +

      '<div class="marquee"><div class="marquee-track">' +
        '<span>Ballet</span><span>Beat-making</span><span>Jazz</span><span>Letterpress</span><span>Illustration</span><span>Piano</span><span>Safeguarding first</span><span>No competitions</span>' +
        '<span>Ballet</span><span>Beat-making</span><span>Jazz</span><span>Letterpress</span><span>Illustration</span><span>Piano</span><span>Safeguarding first</span><span>No competitions</span>' +
      '</div></div>' +

      '<section class="band--flush"><div class="stats">' +
        '<div class="stat"><b data-count="312">0</b><span>young artists funded since 2009</span></div>' +
        '<div class="stat"><b data-count="1.4" data-prefix="\u00A3" data-suffix="m" data-dec="1">\u00A30m</b><span>granted to individuals and studios</span></div>' +
        '<div class="stat"><b data-count="84" data-suffix="%">0%</b><span>still working in their discipline at 25</span></div>' +
      '</div></section>' +

      '<section class="band" id="roster">' + sectionHead("Cohort 14", "Six artists, aged 14 to 18", "Each nominated by a teacher or practitioner, then funded a full year at a time.") +
        '<div class="people">' +
        '<article class="person person--lead dark reveal"><div class="thumb"><img src="' + lead.img + '" alt="' + lead.alt + '"></div>' +
          '<div class="body"><div class="craft">' + lead.craft + '</div>' +
          '<h3><a href="#/artist/idris">' + lead.name + ', ' + lead.age + '</a><span class="tag">Lead grant</span></h3>' +
          '<div class="age">' + lead.city + ' &middot; ' + lead.months + ' months funded</div>' +
          '<p>' + lead.intro + '</p><p>Next milestone: ' + lead.next + '</p>' +
          barHTML(lead.raised, lead.goal) +
          '<div class="player"><div class="player-top">' +
            '<button class="playbtn" id="play" aria-label="Play the work in progress"><svg viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z"/></svg></button>' +
            '<div class="player-meta"><b>Work in progress \u2014 01</b>Unmastered bounce, 1:24</div></div>' +
            '<div class="wave" id="wave" role="slider" aria-label="Seek" tabindex="0"><div class="bars" id="bars"></div><div class="bars2" id="bars2"></div></div>' +
            '<div class="time"><span id="tcur">0:00</span><span>1:24</span></div>' +
          '</div>' +
          '<audio id="aud" preload="none" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"></audio>' +
          '<div class="film" id="film"><div class="film-stage" id="stage">' +
            lead.frames.map(function(f,i){ return '<img src="' + f + '" alt=""' + (i===0?' class="on"':'') + '>'; }).join('') +
            '<div class="film-scrim"></div><div class="film-label">Studio film \u2014 0:32</div>' +
            '<div class="film-ui"><button class="playbtn" id="fplay" aria-label="Play the studio film"><svg viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z"/></svg></button>' +
            '<div class="film-prog"><i id="fprog"></i></div><span class="film-tc" id="ftc">00:00</span></div>' +
          '</div></div>' +
          '<div class="row-actions" style="margin-top:18px"><a class="btn" href="#/give?to=idris">Fund this grant</a><a class="btn btn--ghost" href="#/artist/idris">Open the file</a></div>' +
          '</div></article>' + cards + '</div></section>' +

      '<section class="band band--flush"><div class="quote-band"><p>"They asked what the work needed. Nobody asked me to prove I deserved it."</p><cite>Idris Mensah, cohort 14</cite></div></section>' +

      '<section class="band band--flush"><div class="wide-plate"><img src="' + IMG.group + '" alt="Children singing together in a choir"></div></section>' +

      '<section class="band"><div class="cols">' +
        '<div class="cta reveal"><div class="kicker">For nominators</div><h2>Nominate a young artist</h2><p>Teachers, youth workers and working practitioners can nominate. We want a short description of the work, not a case for sympathy.</p><a class="btn btn--ghost" href="#/programmes">Nomination criteria</a></div>' +
        '<div class="cta reveal" data-d="1"><div class="kicker">For supporters</div><h2>Fund a full year</h2><p>\u00A32,400 covers one artist for twelve months, materials and mentoring included. Restricted grants are reported line by line.</p><a class="btn" href="#/give">See where money goes</a></div>' +
      '</div></section></main>';
  }

  function pageArtist(id){
    var a = ARTISTS[id];
    if(!a) return pageTalent();
    var pct = Math.min(100, Math.round(a.raised / a.goal * 100));
    var budgetRows = a.budget.map(function(b){ return '<div><span>' + b[0] + '</span><span>' + money(b[1]) + '</span></div>'; }).join("");
    var total = a.budget.reduce(function(s,b){ return s + b[1]; }, 0);
    var tl = a.timeline.map(function(t){ return '<div><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join("");

    return '<main class="page-anim">' +
      '<section class="filehead"><a class="back" href="#/talent">Back to the cohort</a>' +
        '<div class="kicker">' + a.craft + '</div>' +
        '<h1 id="h1">' + a.name + ', ' + a.age + '</h1>' +
        '<div class="meta">' + a.city + ' &middot; ' + a.months + ' months funded &middot; nominated by a teacher</div>' +
        '<div class="portrait"><img src="' + a.img + '" alt="' + a.alt + '"></div>' +
      '</section>' +

      '<section class="band"><div class="cols"><div>' +
        '<p class="lead">' + a.intro + '</p><p>' + a.next + '</p>' +
        '<div style="border-left:2px solid var(--ink);padding-left:18px;margin:22px 0">' +
          '<p style="font-family:var(--serif);font-size:19px;color:var(--ink);margin:0">"' + a.quote + '"</p></div>' +
        '<div class="list-rows"><div class="lrow"><span>Mentor</span><span>' + a.mentor + '</span></div>' +
          '<div class="lrow"><span>Safeguarding</span><span>DBS checked, references held</span></div></div>' +
      '</div><div>' +
        '<div class="kicker" style="margin-bottom:10px">The need</div>' +
        '<div class="bar dark" style="margin-bottom:16px"><div class="label"><b>' + money(a.raised) + ' raised</b><span>of ' + money(a.goal) + '</span></div>' +
          '<div class="track"><div class="fill" data-w="' + pct + '"></div></div></div>' +
        '<div class="budget">' + budgetRows + '<div class="total"><span>Total</span><span>' + money(total) + '</span></div></div>' +
        '<a class="btn" href="#/give?to=' + id + '" style="width:100%;text-align:center;margin-top:16px">Fund this grant</a>' +
        '<p class="small muted" style="margin-top:10px">Money is restricted to this file. Anything left over rolls into the library.</p>' +
      '</div></div></section>' +

      '<section class="band"><div class="kicker" style="margin-bottom:18px">The year ahead</div><div class="timeline">' + tl + '</div></section>' +

      (a.frames.length > 1 ? '<section class="band band--flush"><div class="wide-plate"><img src="' + a.frames[a.frames.length-1] + '" alt=""></div></section>' : '') +

      '<section class="band"><div class="cols"><div><h2 style="font-size:24px;margin-bottom:10px">Previous file</h2><p class="small">' + prevName(id) + '</p><a class="link" href="#/artist/' + prevId(id) + '">Open</a></div>' +
      '<div><h2 style="font-size:24px;margin-bottom:10px">Next file</h2><p class="small">' + nextName(id) + '</p><a class="link" href="#/artist/' + nextId(id) + '">Open</a></div></div></section>' +
      '</main>';
  }
  function idx(id){ return ORDER.indexOf(id); }
  function prevId(id){ return ORDER[(idx(id) - 1 + ORDER.length) % ORDER.length]; }
  function nextId(id){ return ORDER[(idx(id) + 1) % ORDER.length]; }
  function prevName(id){ return ARTISTS[prevId(id)].name; }
  function nextName(id){ return ARTISTS[nextId(id)].name; }

  function pageProgrammes(){
    var progs = PROGRAMS.map(function(p, i){
      return '<div class="program reveal" data-d="' + (i + 1) + '"><div class="num">0' + (i + 1) + '</div><div><h3>' + p.t + '</h3><p>' + p.d + '</p></div>' +
        '<div class="meta"><b>' + p.c + '</b>' + p.n + '</div></div>';
    }).join("");
    return '<main class="page-anim">' +
      '<section class="band"><div class="kicker">Charity programmes</div>' +
      '<h1 id="h1" style="margin:16px 0 18px;max-width:18ch">Programmes, and what each one pays for.</h1>' +
      '<p class="lead" style="max-width:56ch">Four programmes, all means-tested, all open to anyone aged 12 to 19 in the regions we cover. We publish the cost of each place because donors deserve to know what they are buying.</p></section>' +
      '<section class="band band--flush"><div class="wide-plate" style="height:210px"><img src="' + IMG.gear + '" alt="Donated musical instruments stacked in a workshop"></div></section>' +
      '<section class="band"><div class="programs">' + progs + '</div></section>' +
      '<section class="band"><div class="cols"><div class="reveal"><h2 style="font-size:26px;margin-bottom:14px">Who is eligible</h2>' +
        '<ul style="padding-left:17px;color:var(--ink-2);font-size:14px;margin:0"><li style="margin-bottom:8px">Aged 12 to 19 on the date of application.</li><li style="margin-bottom:8px">Household income under \u00A334,000, or in receipt of free school meals.</li><li style="margin-bottom:8px">Living in one of our twelve covered boroughs or regions.</li><li style="margin-bottom:8px">A nomination from a teacher, youth worker or practitioner.</li><li>No minimum grade, portfolio size or competition record.</li></ul></div>' +
        '<div class="reveal" data-d="1"><h2 style="font-size:26px;margin-bottom:14px">How decisions are made</h2>' +
        '<p style="font-size:14px">Two staff read every nomination. Panels meet on the first Thursday of each month and consist of one practitioner, one trustee and one former grantee.</p>' +
        '<p style="font-size:14px">Applicants hear back within three weeks. A refusal always names what was missing and invites a resubmission.</p>' +
        '<p style="font-size:14px;margin-bottom:0">Nothing is decided on grades, or on how polished the work already is.</p></div></div></section>' +
      '<section class="band"><div class="lawbar"><div><div class="kicker">Governance</div><h2 style="margin-top:10px">Where the money goes</h2></div>' +
        '<p class="small muted" style="margin:0;max-width:24ch">Figures from the last audited year, ending 31 March.</p></div>' +
        '<div class="list-rows" style="margin-top:24px"><div class="lrow"><span>Direct grants and programme delivery</span><span>81.4%</span></div>' +
        '<div class="lrow"><span>Staff and administration</span><span>11.2%</span></div><div class="lrow"><span>Fundraising</span><span>4.9%</span></div>' +
        '<div class="lrow"><span>Governance and audit</span><span>2.5%</span></div></div>' +
        '<p class="small muted" style="margin-top:18px">Full accounts, trustee register and safeguarding policy are filed with the Charity Commission and available on request.</p></section>' +
      '<section class="band"><div class="split split--give"><div><div class="kicker">Give</div><h3 style="margin:10px 0">Support a programme</h3>' +
        '<p style="margin-bottom:14px">One-off or monthly. Restricted gifts are spent on the line you name and reported quarterly.</p>' +
        '<div class="row-actions" style="margin-top:0"><a class="btn" href="#/give">Give now</a><a class="btn btn--ghost" href="#/give?gift=1">Ask about Gift Aid</a></div></div>' +
        '<div><div class="kicker">Apply</div><h3 style="margin:10px 0">Start a nomination</h3>' +
        '<p style="margin-bottom:14px">Nominations open on the first of each month and close when the panel is full.</p>' +
        '<div class="row-actions" style="margin-top:0"><a class="btn btn--ghost" href="#/give">Nomination form</a></div></div></div></section>' +
      '<section class="band" id="support"><div class="cols"><div><h2 style="font-size:26px;margin-bottom:8px">Talk to the office</h2>' +
        '<p class="small" style="margin-bottom:18px">We answer within two working days. For urgent safeguarding matters, call and ask for the duty officer.</p>' +
        '<div class="list-rows"><div class="lrow"><span>General</span><span>meridiantrust3@gmail.com</span></div><div class="lrow"><span>Grants</span><span>meridiantrust3@gmail.com</span></div>' +
        '<div class="lrow"><span>Telephone</span><span>0161 496 0180</span></div><div class="lrow"><span>Address</span><span>Unit 4, Chorlton Mill, M4</span></div></div></div>' +
        '<div><h2 style="font-size:26px;margin-bottom:8px">Send a message</h2><div class="form">' +
        '<div class="field"><label>Name</label><input type="text" placeholder="Full name"></div>' +
        '<div class="field"><label>Email</label><input type="email" placeholder="you@example.com"></div>' +
        '<div class="field"><label>Subject</label><select><option>Funding enquiry</option><option>Nomination</option><option>Donation</option><option>Press</option><option>Other</option></select></div>' +
        '<div class="field"><label>Message</label><textarea placeholder="Tell us what you need."></textarea></div>' +
        '<button class="btn" type="button">Send message</button></div></div></div></section></main>';
  }

  function pageLegal(params){
    var pr = ["Charity and governance|Constitutions, trustee duties, restructuring, mergers and regulatory engagement with the Charity Commission.",
      "Employment|Contracts of employment, settlement agreements, disciplinary process, tribunal defence and TUPE on transfers.",
      "Safeguarding|Policy drafting, DBS and referral advice, incident response, and representation in regulatory enquiries.",
      "Legacies and trusts|Will disputes, contested legacies, trust administration and probate claims affecting charitable beneficiaries."]
      .map(function(p, i){ var s = p.split("|");
        return '<div class="reveal" data-d="' + (i + 1) + '"><span class="n">0' + (i + 1) + '</span><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div>'; }).join("");

    var activeTab = params && params.get("section") === "partnership" ? "partnership" : "overview";
    return '<main class="page-anim">' + legalSubnav(activeTab) + '<section class="band band--flush"><div class="hero--law">' +
      '<div class="plate"><img src="' + IMG.law + '" alt="A law office interior with a desk and bookshelves"></div>' +
      '<div class="kicker">Meridian Legal &middot; Solicitors</div>' +
      '<h1 id="h1" style="margin:14px 0 18px;font-size:40px">Counsel for organisations that work with people.</h1>' +
      '<p class="lead" style="max-width:58ch">A four-partner practice acting for charities, funders, arts organisations and the families they serve. We take instructions on the matters that carry real exposure \u2014 contracts, safeguarding, employment, legacies \u2014 and we are used to being the call made before a decision, not after it.</p>' +
      '<div class="row-actions"><a class="btn" href="#/legal?section=partnership">Become a partner</a><a class="btn btn--ghost" href="#/legal?section=practice">Practice areas</a></div></div></section>' +
      '<section class="band band--tight"><div class="list-rows"><div class="lrow"><span>Regulated by</span><span>Solicitors Regulation Authority &middot; practice no. 661204</span></div>' +
      '<div class="lrow"><span>Jurisdiction</span><span>England and Wales</span></div></div></section>' +
      '<section class="band" id="practice">' + sectionHead("Instructions", "Practice areas", "Cross-border matters handled with correspondent firms.") +
      '<div class="practice">' + pr + '</div></section>' +
      '<section class="band band--flush"><div class="wide-plate" style="height:180px"><img src="' + IMG.board + '" alt="A long conference table in a meeting room"></div></section>' +
      '<section class="band"><div class="lawband"><h2 style="margin-bottom:12px">How we work</h2>' +
      '<p style="font-size:14px;max-width:60ch">Every instruction is led by a partner from the first call. We give a written scope and fee estimate before work starts, and we do not bill for the time it takes to explain our own invoice.</p>' +
      '<p style="font-size:14px;max-width:60ch;margin-bottom:0">Where a matter suits fixed fees or a capped monthly retainer, we will say so. Where it does not, we will say that too.</p></div></section>' +
      '<section class="band">' + sectionHead("Transparency", "Fees", "Indicative rates, exclusive of VAT and disbursements.") +
      '<div class="list-rows"><div class="lrow"><span>Partner, hourly</span><span>\u00A3310</span></div><div class="lrow"><span>Senior associate, hourly</span><span>\u00A3225</span></div>' +
      '<div class="lrow"><span>Employment contract review, fixed</span><span>\u00A3480</span></div><div class="lrow"><span>Governance health check, fixed</span><span>\u00A31,250</span></div>' +
      '<div class="lrow"><span>Charity retainer, monthly</span><span>From \u00A3650</span></div></div>' +
      '<p class="small muted" style="margin-top:18px">First consultation is thirty minutes at no charge for charities with an income under \u00A3250,000.</p></section>' +
      '<section class="band">' + sectionHead("People", "The partners", "Admitted solicitors of England and Wales.") +
      '<div class="counsel"><div><h4>Rosalind Achebe</h4><p class="muted">Charity and governance. Admitted 2004.</p></div>' +
      '<div><h4>Martin Lowry</h4><p class="muted">Employment. Admitted 1999.</p></div>' +
      '<div><h4>Priya Ramanathan</h4><p class="muted">Safeguarding and regulatory. Admitted 2011.</p></div></div></section>' +
      '<section class="band" id="partnership"><div class="cols"><div><h2 style="font-size:26px;margin-bottom:12px">Partnership enquiries</h2>' +
      '<p class="small" style="margin-bottom:18px">Tell us about the partnership you have in mind. A member of our team will be assigned to your enquiry and contact you for any further information.</p>' +
      '<div class="list-rows"><div class="lrow"><span>Telephone</span><span>0161 496 0199</span></div><div class="lrow"><span>Email</span><span>meridiantrust3@gmail.com</span></div>' +
      '<div class="lrow"><span>Hours</span><span>Mon to Fri, 09:00 to 18:00</span></div></div>' +
      '<p class="small muted" style="margin-top:18px">Meridian Legal LLP is authorised and regulated by the Solicitors Regulation Authority. A list of partners is available for inspection at the registered office.</p></div>' +
      '<div><form class="form" id="partner-form"><div class="field"><label for="partner-name">Name</label><input id="partner-name" name="name" type="text" placeholder="Full name" required></div>' +
      '<div class="field"><label for="partner-org">Organisation</label><input id="partner-org" name="organisation" type="text" placeholder="Organisation name" required></div>' +
      '<div class="field"><label for="partner-email">Email</label><input id="partner-email" name="email" type="email" placeholder="you@example.com" required></div>' +
      '<div class="field"><label for="partner-type">Partnership type</label><select id="partner-type" name="type" required><option value="" selected disabled>Select one</option><option>Referral partnership</option><option>Legal services partnership</option><option>Community or charity partnership</option><option>Other</option></select></div>' +
      '<div class="field"><label for="partner-details">Tell us about your proposal</label><textarea id="partner-details" name="details" placeholder="Briefly describe the partnership you are requesting."></textarea></div>' +
      '<button class="btn" type="submit">Request a partnership</button>' +
      '<p class="note muted" id="partner-status" role="status" aria-live="polite" style="margin:2px 0 0">Your email app will open with these details. Send the email to submit your request. An assigned team member will follow up for any further information. This enquiry does not create a solicitor\u2013client relationship.</p></form></div></div></section></main>';
  }

  function legalSubnav(active){
    return '<nav class="subnav" aria-label="Legal navigation"><a href="#/legal"' + (active === "overview" ? ' aria-current="page"' : '') + '>Overview</a>' +
      '<a href="#/legal/firm"' + (active === "firm" ? ' aria-current="page"' : '') + '>About &amp; impact</a>' +
      '<a href="#/legal?section=partnership"' + (active === "partnership" ? ' aria-current="page"' : '') + '>Partnerships</a></nav>';
  }

  function pageLegalFirm(){
    return '<main class="page-anim">' + legalSubnav("firm") +
      '<section class="firm-hero"><div><div class="kicker">Meridian Legal &middot; About the firm</div>' +
      '<h1 id="h1">Legal advice for decisions that matter.</h1>' +
      '<p class="lead">We work with charities, funders, arts organisations and families on governance, employment, safeguarding, legacies and trusts.</p>' +
      '<a class="btn" href="#/legal?section=practice">Explore our practice</a></div>' +
      '<div class="firm-hero-image"><img src="' + IMG.board + '" alt="A conference table prepared for a legal team meeting"></div></section>' +
      '<section class="firm-stats" aria-label="Meridian Legal at a glance">' +
      '<div class="firm-stat"><b>4</b><span>core practice areas</span></div>' +
      '<div class="firm-stat"><b>Partner-led</b><span>on every instruction</span></div>' +
      '<div class="firm-stat"><b>30 min</b><span>no-charge first consultation for eligible charities</span></div>' +
      '<div class="firm-stat"><b>£250k</b><span>annual income threshold for the no-charge consultation</span></div></section>' +
      '<section class="band"><div class="firm-purpose"><div class="kicker">Practice with purpose</div>' +
      '<h2>Clear advice, led by a partner.</h2>' +
      '<p>Every instruction is partner-led from the first call. We set out the scope and fee estimate before work begins, and explain the options in plain terms so organisations can make informed decisions.</p></div></section>' +
      '<section class="band">' + sectionHead("Our work", "Areas of focus", "Practical legal support across the decisions that shape organisations and families.") +
      '<div class="firm-cards"><article class="firm-card"><span>01</span><h3>Charity and governance</h3><p>Trustee duties, constitutions, restructuring, mergers and regulatory engagement.</p></article>' +
      '<article class="firm-card"><span>02</span><h3>Employment</h3><p>Employment contracts, settlement agreements, disciplinary matters, tribunal defence and TUPE.</p></article>' +
      '<article class="firm-card"><span>03</span><h3>Safeguarding</h3><p>Policy drafting, incident response, DBS and referral advice, and regulatory enquiries.</p></article>' +
      '<article class="firm-card"><span>04</span><h3>Legacies and trusts</h3><p>Will disputes, contested legacies, trust administration and probate claims.</p></article></div></section>' +
      '<section class="band"><div class="firm-cta"><div><div class="kicker">Work with us</div><h2>Start a conversation.</h2><p>Tell us about a partnership or legal matter and an assigned team member will follow up.</p></div>' +
      '<a class="btn" href="#/legal?section=partnership">Partnership enquiries</a></div></section></main>';
  }

  function wireLegal(){
    var form = document.getElementById("partner-form");
    if(!form) return;
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var name = form.querySelector("#partner-name").value.trim();
      var organisation = form.querySelector("#partner-org").value.trim();
      var email = form.querySelector("#partner-email").value.trim();
      var type = form.querySelector("#partner-type").value;
      var details = form.querySelector("#partner-details").value.trim();
      var subject = encodeURIComponent("Partnership request from " + organisation);
      var body = encodeURIComponent("Name: " + name + "\nOrganisation: " + organisation + "\nEmail: " + email + "\nPartnership type: " + type + "\n\nProposal details:\n" + details);
      var status = document.getElementById("partner-status");
      status.textContent = "Your email app should open with the request. Send the email to submit it. A member of our team will be assigned to follow up with you for any further information.";
      window.location.href = "mailto:meridiantrust3@gmail.com?subject=" + subject + "&body=" + body;
    });
  }

  var D = { amount:50, monthly:false, to:"general", giftAidEnquiry:false };

  function allocationOptions(){
    var o = '<option value="general">Where it is needed most</option><optgroup label="Programmes">';
    PROGRAMS.forEach(function(p, i){ o += '<option value="prog' + i + '">' + p.t + '</option>'; });
    o += '</optgroup><optgroup label="Individual files">';
    ORDER.forEach(function(k){ o += '<option value="' + k + '">' + ARTISTS[k].name + ', ' + ARTISTS[k].age + '</option>'; });
    return o + '</optgroup>';
  }

  function impactText(){
    var unit = 45, label = "three-hour studio blocks";
    if(D.to.indexOf("prog") === 0){ var p = PROGRAMS[+D.to.slice(4)]; unit = p.unit; label = p.t.toLowerCase(); }
    var n = Math.max(1, Math.round(D.amount / unit));
    if(D.to !== "general" && D.to.indexOf("prog") !== 0){
      var a = ARTISTS[D.to];
      var left = Math.max(0, a.goal - a.raised);
      if(left === 0) return a.name + '\'s file is fully funded. Please choose another destination.';
      if(D.amount >= left) return 'A gift of <b>' + money(D.amount) + '</b> could cover the remaining funding for ' + a.name + ', if confirmed.';
      return 'If confirmed, a gift of <b>' + money(D.amount) + '</b> could bring this file to ' + Math.min(100, Math.round((a.raised + D.amount) / a.goal * 100)) + '%. ' + money(Math.max(0, left - D.amount)) + ' would remain.';
    }
    return 'If confirmed, a gift of <b>' + money(D.amount) + '</b> could fund about ' + n + ' ' + label + '.';
  }

  function pageGive(params){
    if(params.get("to")) D.to = params.get("to");
    D.giftAidEnquiry = params.get("gift") === "1";
    return '<main class="page-anim"><section class="band"><div class="kicker">Donate</div>' +
      '<h1 id="h1" style="margin:16px 0 16px;max-width:20ch">Fund the thing, not the overhead.</h1>' +
      '<p class="lead" style="max-width:54ch">Choose an amount and where you would like it to go. We will prepare a reference for you to email our team, who will reply with the next steps to arrange your gift.</p></section>' +
      '<section class="band"><div class="cols"><div>' +
        '<div class="widget"><div class="widget-head"><h3>Plan your gift</h3><p>No payment is taken on this site.</p></div>' +
        '<div class="widget-body" id="wbody">' +
          '<div class="seg" role="group" aria-label="Frequency">' +
            '<button type="button" data-freq="one" aria-pressed="' + (!D.monthly) + '">One-off</button>' +
            '<button type="button" data-freq="month" aria-pressed="' + (D.monthly) + '">Monthly</button></div>' +
          '<div class="amounts" role="group" aria-label="Preset amounts">' +
            [15,25,50,100,250,500].map(function(v){ return '<button type="button" data-amt="' + v + '" aria-pressed="' + (D.amount === v) + '">\u00A3' + v + '</button>'; }).join("") +
          '</div>' +
          '<div class="custom"><span>\u00A3</span><input id="custom" type="number" min="1" step="1" placeholder="Other amount" value="' + (D.amount) + '"></div>' +
          '<div class="field"><label for="alloc">I would like my gift to support</label><select id="alloc">' + allocationOptions() + '</select></div>' +
          '<div class="impact" id="impact">' + impactText() + '</div>' +
          '<button class="btn" id="request" type="button" style="width:100%;text-align:center;margin-top:16px">Get a donation reference</button>' +
          '<p class="note muted" style="margin:10px 0 0">Email the reference and your chosen cause to our team. They will reply to arrange the gift.</p>' +
        '</div></div>' +
      '</div><div>' +
        '<div class="kicker" style="margin-bottom:12px">What gifts buy</div>' +
        '<div class="list-rows">' + PROGRAMS.map(function(p){ return '<div class="lrow"><span>' + p.t + '</span><span>' + p.c + '</span></div>'; }).join("") + '</div>' +
        '<div class="kicker" style="margin:24px 0 12px">Other ways</div>' +
        '<div class="list-rows"><div class="lrow"><span>Standing order, by post</span><span>Form</span></div>' +
        '<div class="lrow"><span>Leave a legacy</span><span>Guide</span></div>' +
        '<div class="lrow"><span>Give in memory</span><span>Guide</span></div>' +
        '<div class="lrow"><span>Employer matching</span><span>List</span></div></div>' +
        '<p class="small muted" style="margin-top:20px">After you contact us, our team will confirm how to complete your gift and arrange a receipt.</p>' +
      '</div></div></section></main>';
  }

  function paintWidget(){
    var wb = document.getElementById("wbody");
    if(!wb) return;
    wb.querySelectorAll("[data-freq]").forEach(function(b){ b.setAttribute("aria-pressed", String((b.dataset.freq === "month") === D.monthly)); });
    wb.querySelectorAll("[data-amt]").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.amt === D.amount)); });
    var ci = document.getElementById("custom"); if(ci) ci.value = D.amount;
    var sel = document.getElementById("alloc"); if(sel) sel.value = D.to;
    var imp = document.getElementById("impact"); if(imp) imp.innerHTML = impactText();
  }

  function wireGive(){
    var wb = document.getElementById("wbody");
    if(!wb) return;
    paintWidget();
    wb.addEventListener("click", function(e){
      var t = e.target.closest("button");
      if(!t) return;
      if(t.dataset.freq){ D.monthly = t.dataset.freq === "month"; paintWidget(); }
      if(t.dataset.amt){ D.amount = +t.dataset.amt; paintWidget(); }
      if(t.id === "request") showDonationInstructions();
    });
    wb.addEventListener("input", function(e){
      if(e.target.id === "custom"){ D.amount = Math.max(1, +e.target.value || 1); paintWidget(); }
      if(e.target.id === "alloc"){ D.to = e.target.value; paintWidget(); }
    });
    wb.addEventListener("change", function(e){
      if(e.target.id === "alloc"){ D.to = e.target.value; paintWidget(); }
    });
  }

  function showDonationInstructions(){
    var wb = document.getElementById("wbody");
    var ref = "MRD-" + String(Math.floor(Math.random() * 900000) + 100000);
    var dest = D.to === "general" ? "where it is needed most" : (D.to.indexOf("prog") === 0 ? PROGRAMS[+D.to.slice(4)].t.toLowerCase() : ARTISTS[D.to].name);
    var cadence = D.monthly ? ' monthly' : ' one-off';
    var subject = encodeURIComponent('Donation enquiry ' + ref);
    var body = encodeURIComponent('Hello Meridian Trust team,\n\nI would like to arrange a ' + money(D.amount) + cadence + ' donation.\nReference: ' + ref + '\nPlease allocate it to: ' + dest + '\n' + (D.giftAidEnquiry ? '\nI would also like information about Gift Aid.\n' : '') + '\nPlease reply with the next steps.\n\nMy name and contact details:\n');
    var mailto = 'mailto:meridiantrust3@gmail.com?subject=' + subject + '&body=' + body;
    wb.innerHTML = '<div class="done"><h3>Next steps</h3>' +
      '<p>No payment has been made on this site. To arrange your ' + money(D.amount) + cadence + ' gift for ' + dest + ', email our team and include the reference below. They will reply with the next steps.</p>' +
      (D.giftAidEnquiry ? '<p class="small">Your email will also ask the team for Gift Aid information.</p>' : '') +
      '<p class="ref">' + ref + '</p>' +
      '<p><a class="btn" href="' + mailto + '">Email the team</a></p>' +
      '<p class="small muted">Or email <a href="mailto:meridiantrust3@gmail.com">meridiantrust3@gmail.com</a> and include your reference and what you would like your gift to support.</p>' +
      '<div class="row-actions" style="margin-top:14px"><a class="btn btn--ghost" href="#/talent">Back to the cohort</a></div></div>';
  }

  function arm(){
    var h1 = view.querySelector("h1#h1");
    if(h1 && !reduce && booted){
      h1.innerHTML = h1.innerHTML.split(/(\s+)/).map(function(p, i){
        if(/^\s+$/.test(p) || p === "") return " ";
        return '<span class="word" style="animation-delay:' + (0.05 * i + 0.05).toFixed(2) + 's">' + p + '</span>';
      }).join("");
    }
    view.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
    view.querySelectorAll(".fill[data-w]").forEach(function(el){
      var box = new IntersectionObserver(function(en){
        if(en[0].isIntersecting){
          var w = el.dataset.w + "%";
          if(reduce) el.style.width = w;
          else el.animate([{width:"0%"},{width:w}], {duration:1400, easing:"cubic-bezier(.2,.7,.3,1)", fill:"forwards"});
          el.style.width = w; box.disconnect();
        }
      }, {threshold:.4});
      box.observe(el);
    });
    view.querySelectorAll("[data-count]").forEach(function(el){
      var box = new IntersectionObserver(function(en){
        if(!en[0].isIntersecting) return;
        var target = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
        if(reduce){ el.textContent = pre + target.toFixed(dec) + suf; }
        else{
          var s = performance.now();
          (function tick(n){
            var p = Math.min((n - s) / 1500, 1), e = 1 - Math.pow(1 - p, 3);
            el.textContent = pre + (target * e).toFixed(dec) + suf;
            if(p < 1) requestAnimationFrame(tick);
          })(s);
        }
        box.disconnect();
      }, {threshold:.6});
      box.observe(el);
    });
  }

  function render(){
    var raw = (location.hash || "#/talent").replace(/^#\/?/, "");
    var parts = raw.split("?");
    var path = parts[0].split("/");
    var params = new URLSearchParams(parts[1] || "");
    var page = path[0] || "talent";

    if(page === "artist") view.innerHTML = pageArtist(path[1]);
    else if(page === "programmes") view.innerHTML = pageProgrammes();
    else if(page === "legal" && path[1] === "firm") view.innerHTML = pageLegalFirm();
    else if(page === "legal") view.innerHTML = pageLegal(params);
    else if(page === "give") view.innerHTML = pageGive(params);
    else view.innerHTML = pageTalent();

    document.querySelectorAll(".nav a").forEach(function(a){
      if(a.dataset.page === page || (page === "artist" && a.dataset.page === "talent")) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });

    arm();
    if(page === "talent") wirePlayer();
    if(page === "give") wireGive();
    if(page === "legal") wireLegal();
    var section = page === "legal" ? params.get("section") : null;
    var target = section && document.getElementById(section);
    if(target) target.scrollIntoView({behavior:"smooth", block:"start"});
    else window.scrollTo({top:0, behavior:"instant"});
  }

  function wirePlayer(){
    var aud = document.getElementById("aud"), play = document.getElementById("play"),
        wave = document.getElementById("wave"), bars = document.getElementById("bars"),
        bars2 = document.getElementById("bars2"), tcur = document.getElementById("tcur");
    if(!aud || !play) return;

    var heights = [];
    for(var i = 0; i < 46; i++) heights.push(20 + Math.round(Math.abs(Math.sin(i * 1.7)) * 55 + Math.random() * 20));
    bars.innerHTML = heights.map(function(h){ return '<span style="height:' + Math.min(100, h) + '%"></span>'; }).join("");
    bars2.innerHTML = heights.map(function(h){ return '<span style="height:' + Math.min(100, h) + '%"></span>'; }).join("");

    function fmt(s){ var m = Math.floor(s / 60), r = Math.floor(s % 60); return m + ":" + (r < 10 ? "0" : "") + r; }

    play.addEventListener("click", function(){
      if(aud.paused){ aud.play().catch(function(){ tcur.textContent = "\u2014"; }); } else { aud.pause(); }
    });
    aud.addEventListener("play", function(){ play.innerHTML = '<svg viewBox="0 0 12 12"><rect x="2" y="1" width="3" height="10"/><rect x="7" y="1" width="3" height="10"/></svg>'; });
    aud.addEventListener("pause", function(){ play.innerHTML = '<svg viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z"/></svg>'; });
    aud.addEventListener("timeupdate", function(){
      var p = aud.duration ? aud.currentTime / aud.duration : 0;
      bars2.style.clipPath = "inset(0 " + (100 - p * 100) + "% 0 0)";
      tcur.textContent = fmt(aud.currentTime);
    });
    aud.addEventListener("ended", function(){ bars2.style.clipPath = "inset(0 100% 0 0)"; });
    wave.addEventListener("click", function(e){
      if(!aud.duration) return;
      var r = wave.getBoundingClientRect();
      aud.currentTime = ((e.clientX - r.left) / r.width) * aud.duration;
    });

    var stage = document.getElementById("stage"), fplay = document.getElementById("fplay"),
        fprog = document.getElementById("fprog"), ftc = document.getElementById("ftc");
    if(!stage) return;
    var frames = stage.querySelectorAll("img"), fi = 0, timer = null, secs = 0, total = 32;

    function paintFilm(){
      frames.forEach(function(f, i){ f.classList.toggle("on", i === fi); });
      fprog.style.width = (secs / total * 100) + "%";
      ftc.textContent = "00:" + String(secs).padStart(2, "0");
    }
    function stopFilm(){ clearInterval(timer); timer = null; fplay.innerHTML = '<svg viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z"/></svg>'; }
    function startFilm(){
      fplay.innerHTML = '<svg viewBox="0 0 12 12"><rect x="2" y="1" width="3" height="10"/><rect x="7" y="1" width="3" height="10"/></svg>';
      timer = setInterval(function(){
        secs++;
        if(secs % 8 === 0 && fi < frames.length - 1) fi++;
        if(secs >= total){ stopFilm(); secs = total; fi = frames.length - 1; }
        paintFilm();
      }, 1000);
    }
    fplay.addEventListener("click", function(){ if(timer) stopFilm(); else startFilm(); });
    paintFilm();
  }

  function boot(){
    var p = document.getElementById("preloader");
    var fill = document.getElementById("pl-fill");
    var num = document.getElementById("pl-num");
    var finished = false;

    function done(){
      if(finished) return;
      finished = true;
      booted = true;
      arm();
      setTimeout(function(){
        p.classList.add("pl-out");
        setTimeout(function(){ if(p.parentNode) p.remove(); }, 600);
      }, 120);
    }

    if(reduce){ p.remove(); booted = true; return; }

    var t0 = performance.now(), dur = 1500;
    (function step(n){
      var k = Math.min((n - t0) / dur, 1);
      var e = 1 - Math.pow(1 - k, 3);
      fill.style.width = (e * 100) + "%";
      num.textContent = String(Math.round(e * 100)).padStart(3, "0");
      if(k < 1) requestAnimationFrame(step); else done();
    })(t0);

    p.addEventListener("click", done);
  }

  window.addEventListener("hashchange", render);
  render();
  boot();
})();

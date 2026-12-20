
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
    idris:{ name:"Idris Mensah", age:16, craft:"Production and beat-making", city:"Brooklyn, New York", months:14, raised:0, goal:2400,
      img:IMG.prod, alt:"A music producer working at a laptop in a recording studio",
      blurb:"Builds beats on a borrowed laptop that overheats after forty minutes. Three EPs for local rappers and a short film score already behind him.",
      intro:"Idris builds beats on a borrowed laptop that overheats after forty minutes. He has produced three EPs for local rappers and scored a short film for a youth theatre. The request would provide a rebuilt desktop, an interface and a monitored room share at a local studio so he can mix at volume instead of on headphones.",
      next:"A self-produced nine-track project with two paid session players — the first time he works with musicians rather than samples.",
      mentor:"Ruth Adeyemi, producer and mix engineer",
      budget:[["Rebuilt desktop, 32GB, quiet case",900],["Audio interface",260],["12 hours monitored studio, booked",540],["Two session players, three days",700]],
      timeline:[["Month 2","Source desktop and complete studio induction"],["Month 6","Record first three tracks with session players"],["Month 11","Mix, master and prepare a small-label release"]],
      quote:"They asked what the work needed. Nobody asked me to prove I deserved it.",
      frames:[IMG.desk,IMG.prod,IMG.studio]
    },
    noor:{ name:"Noor Haddad", age:15, craft:"Ballet", city:"Detroit, Michigan", months:8, raised:0, goal:1900,
      img:IMG.ballet, alt:"A young ballet dancer practicing in a studio",
      blurb:"Accepted onto a vocational scheme two hours from home. Travel support could help her stay in the room.",
      intro:"Noor was accepted into an arts program two hours from home and was close to turning it down over travel costs. The request includes pointe shoes every eleven weeks and transportation to classes.",
      next:"A first associate placement, and a second pair of shoes fitted properly rather than handed down.",
      mentor:"Adele Marsh, former soloist",
      budget:[["Pointe shoes, five pairs",425],["Travel, eight months",780],["Private coaching, 20 hours",695]],
      timeline:[["Month 1","Arrange travel support and fit shoes"],["Month 4","Work toward an associate placement"],["Month 8","Complete end-of-year assessment"]],
      quote:"I stopped counting the fare and started counting the classes.",
      frames:[IMG.ballet,IMG.stage]
    },
    callum:{ name:"Callum Reid", age:17, craft:"Jazz trumpet", city:"Chicago, Illinois", months:24, raised:0, goal:2200,
      img:IMG.trumpet, alt:"A young trumpet player in a rehearsal room",
      blurb:"Holds the lead chair in a youth jazz orchestra and sits in with two professional quartets.",
      intro:"Callum holds the lead chair in a youth jazz orchestra and is regularly asked to sit in with two professional quartets. He has been playing on a school instrument with a sticking second valve. Requested support would provide a used Bach Strad and fortnightly lessons with a working player.",
      next:"A conservatory audition in fall 2027 and a first paid performance.",
      mentor:"Ewan Blyth, trumpeter",
      budget:[["Used Bach Stradivarius",1450],["Twenty lessons",600],["Mouthpieces and service",150]],
      timeline:[["Month 1","Source an instrument and begin lessons"],["Month 9","Work toward a first paid performance"],["Month 14","Prepare for conservatory auditions"]],
      quote:"The horn was the difference between being heard and being forgiven.",
      frames:[IMG.trumpet,IMG.group]
    },
    ada:{ name:"Ada Whitcombe", age:18, craft:"Printmaking", city:"Philadelphia, Pennsylvania", months:6, raised:0, goal:1500,
      img:IMG.press, alt:"Hands setting metal type in a letterpress workshop",
      blurb:"Runs a small letterpress press out of a shared studio. Works in editions, not one-offs.",
      intro:"Ada runs a small letterpress press from a shared studio and works in editions rather than one-offs. The request would cover paper stock, plate costs and a technician's time for two open-edition runs, plus her share of the studio rent while she is producing.",
      next:"Two open editions of forty, and a first small fair.",
      mentor:"Peter Nyman, letterpress printer",
      budget:[["Paper stock, two runs",480],["Plate and polymer",320],["Technician time",400],["Studio rent contribution",300]],
      timeline:[["Month 1","Order stock and prepare plates"],["Month 3","Pull the first edition"],["Month 6","Submit work to a fair"]],
      quote:"An edition only means something if you can afford the paper.",
      frames:[IMG.press,IMG.studio]
    },
    tomas:{ name:"Tomas Ferreira", age:15, craft:"Illustration", city:"Austin, Texas", months:11, raised:0, goal:1350,
      img:IMG.tablet, alt:"Portrait of a young illustrator",
      blurb:"Draws long-form comics about his family's move to the United States. Working in panels, not single images.",
      intro:"Tomas draws long-form comics about his family's move to the United States, in panels, with a patience well beyond his age. He has been working on a five-year-old tablet with a dead pressure strip. Requested support would provide a pressure-sensitive tablet and mentorship with a published cartoonist.",
      next:"A thirty-page first chapter, and a table at a small press fair.",
      mentor:"Ines Cardoso, cartoonist",
      budget:[["Pressure-sensitive tablet",480],["Twelve mentor sessions",800],["Printing, first chapter",70]],
      timeline:[["Month 1","Source tablet and match a mentor"],["Month 5","Complete chapter-one thumbnails"],["Month 11","Print the chapter and apply for a fair table"]],
      quote:"The pen has to know how hard I press. Mine stopped knowing.",
      frames:[IMG.tablet,IMG.studio]
    },
    elena:{ name:"Elena Vasquez", age:14, craft:"Piano", city:"Baltimore, Maryland", months:4, raised:0, goal:1100,
      img:IMG.piano, alt:"A young pianist practicing on a grand piano",
      blurb:"Plays in a regional youth orchestra on a school upright with three dead keys.",
      intro:"Elena plays in a regional youth orchestra and practices on a school upright with three dead keys in the top octave. Requested support would contribute to a fractional-size loan piano, a technician's tuning each term and an adjustable bench.",
      next:"A first solo spot in the youth orchestra's spring program.",
      mentor:"Gwen Llewellyn, accompanist",
      budget:[["Loan piano contribution",600],["Three tunings",300],["Adjustable bench",200]],
      timeline:[["Month 1","Piano delivered and tuned"],["Month 3","Solo spot scheduled"],["Month 6","Spring concert"]],
      quote:"Three dead keys teach you to avoid them. Then you need them.",
      frames:[IMG.piano,IMG.cello]
    }
  };
  var ORDER = ["idris","noor","callum","ada","tomas","elena"];

  var PROGRAMS = [
    {t:"Instrument and equipment library", d:"The planned lending library will offer orchestral strings, brass, amps, interfaces and cameras. Loans are intended to run for a school year and renew while the student is still playing.", c:"$180 per loan", unit:180},
    {t:"Studio hours", d:"The planned program will provide booked time at partner studios for recording, mixing and rehearsal. Students will book three-hour blocks and keep all masters and stems.", c:"$45 per block", unit:45},
    {t:"Travel and audition costs", d:"The program plans to help cover travel, overnight stays and audition fees for arts programs, youth orchestras and company auditions outside a student's home city.", c:"$95 average", unit:95},
    {t:"Mentoring", d:"The planned program will offer twelve sessions a year with a working practitioner in the same discipline, paid at professional day rates.", c:"$1,100 per pairing", unit:1100}
  ];

  function money(n){ return "$" + Math.round(n).toLocaleString("en-US"); }

  function barHTML(raised, goal){
    var pct = Math.min(100, Math.round(raised / goal * 100));
    return '<div class="bar"><div class="label"><b>Funding target</b><span>' + money(goal) + '</span></div>' +
      '<div class="track"><div class="fill" data-w="' + pct + '"></div></div><p class="small muted" style="margin:8px 0 0">Pre-launch request; no funds have been collected through this site.</p></div>';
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
        '<div class="age">' + a.city + ' &middot; ' + a.months + ' months requested</div>' +
        '<p>' + a.blurb + '</p>' + barHTML(a.raised, a.goal) +
        '<div class="row-actions" style="margin-top:14px"><a class="link" href="#/artist/' + k + '">Open the file</a></div></div></article>';
    }).join("");

    return '<main class="page-anim">' +
      '<section class="band"><div class="hero"><div>' +
        '<div class="kicker">Los Angeles launch &middot; December 20, 2026</div>' +
        '<h1 id="h1">We back young talent before the world notices it.</h1>' +
        '<p class="lead">Launching in 2026, Meridian will help young artists access the instruments, studios, teachers and materials they need to develop their work. No competitions. No spectacle. We focus on the support each artist needs to take the next step.</p>' +
        '<div class="row-actions"><a class="btn" href="#roster">Meet the inaugural artists</a><a class="btn btn--ghost" href="#/programs">How funding works</a></div>' +
      '</div><figure class="figure reveal" data-d="2"><img src="' + IMG.cello + '" alt="A young cellist practicing in a bright room"><figcaption>Los Angeles, California</figcaption></figure></div></section>' +

      '<div class="marquee"><div class="marquee-track">' +
        '<span>Ballet</span><span>Beat-making</span><span>Jazz</span><span>Letterpress</span><span>Illustration</span><span>Piano</span><span>Safeguarding first</span><span>No competitions</span>' +
        '<span>Ballet</span><span>Beat-making</span><span>Jazz</span><span>Letterpress</span><span>Illustration</span><span>Piano</span><span>Safeguarding first</span><span>No competitions</span>' +
      '</div></div>' +

      '<section class="band--flush"><div class="stats">' +
        '<div class="stat"><b>2026</b><span>launch year</span></div>' +
        '<div class="stat"><b>Los Angeles</b><span>launch city</span></div>' +
        '<div class="stat"><b>4</b><span>arts programs in our inaugural year</span></div>' +
      '</div></section>' +

      '<section class="band" id="roster">' + sectionHead("Inaugural cohort", "Six artist profiles", "Meet the young artists and funding requests featured for Meridian's 2026 launch.") +
        '<div class="people">' +
        '<article class="person person--lead dark reveal"><div class="thumb"><img src="' + lead.img + '" alt="' + lead.alt + '"></div>' +
          '<div class="body"><div class="craft">' + lead.craft + '</div>' +
          '<h3><a href="#/artist/idris">' + lead.name + ', ' + lead.age + '</a><span class="tag">Featured request</span></h3>' +
          '<div class="age">' + lead.city + ' &middot; ' + lead.months + ' months requested</div>' +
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
          '<div class="row-actions" style="margin-top:18px"><a class="btn" href="#/give?to=idris">Add to giving waitlist</a><a class="btn btn--ghost" href="#/artist/idris">Open the file</a></div>' +
          '</div></article>' + cards + '</div></section>' +

      '<section class="band band--flush"><div class="quote-band"><p>A new foundation. A first year of opportunity for young artists.</p><cite>Los Angeles launch &middot; December 20, 2026</cite></div></section>' +

      '<section class="band band--flush"><div class="wide-plate"><img src="' + IMG.group + '" alt="Children singing together in a choir"></div></section>' +

      '<section class="band"><div class="cols">' +
        '<div class="cta reveal"><div class="kicker">For nominators</div><h2>Nominate a young artist</h2><p>Teachers, youth workers and working practitioners can nominate. We want a short description of the work, not a case for sympathy.</p><a class="btn btn--ghost" href="#/programs">Nomination criteria</a></div>' +
        '<div class="cta reveal" data-d="1"><div class="kicker">For supporters</div><h2>Join the pre-launch giving list</h2><p>Choose an amount and program now. Our team will contact you after launch to arrange any contribution.</p><a class="btn" href="#/give">Join the giving waitlist</a></div>' +
      '</div></section>' +

      '<section class="band band--tight"><article class="host-card reveal" aria-labelledby="main-host-name">' +
        '<div class="host-card__portrait"><img src="media/photo_2026-12-18_22-48-18.jpg" alt="Portrait of Russell Hartley"></div>' +
        '<div class="host-card__body"><div class="kicker">Meet the hosts</div><div class="host-card__role">Main host</div>' +
          '<h2 id="main-host-name">Russell Hartley</h2><div class="host-card__rule"></div>' +
          '<p>Hosting Meridian Trust’s Los Angeles launch.</p><div class="host-card__meta">Meridian Trust &middot; Los Angeles &middot; 2026</div>' +
        '</div></article>' +
        '<article class="host-card reveal" aria-labelledby="michael-host-name">' +
          '<div class="host-card__portrait"><img src="media/photo_2026-12-20_21-12-28.jpg" alt="Portrait of Michael Desronvil"></div>' +
          '<div class="host-card__body"><div class="kicker">Meet the hosts</div><div class="host-card__role">Host</div>' +
            '<h2 id="michael-host-name">Michael Desronvil</h2><div class="host-card__rule"></div>' +
            '<p>Hosting Meridian Trust’s Los Angeles launch.</p><div class="host-card__meta">Meridian Trust &middot; Los Angeles &middot; 2026</div>' +
          '</div></article></section></main>';
  }

  function pageArtist(id){
    var a = ARTISTS[id];
    if(!a) return pageTalent();
    var pct = Math.min(100, Math.round(a.raised / a.goal * 100));
    var budgetRows = a.budget.map(function(b){ return '<div><span>' + b[0] + '</span><span>' + money(b[1]) + '</span></div>'; }).join("");
    var total = a.budget.reduce(function(s,b){ return s + b[1]; }, 0);
    var tl = a.timeline.map(function(t){ return '<div><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join("");

    return '<main class="page-anim">' +
      '<section class="filehead"><a class="back" href="#/talent">Back to the inaugural cohort</a>' +
        '<div class="kicker">' + a.craft + '</div>' +
        '<h1 id="h1">' + a.name + ', ' + a.age + '</h1>' +
        '<div class="meta">' + a.city + ' &middot; ' + a.months + ' months requested &middot; nominated by a teacher</div>' +
        '<div class="portrait"><img src="' + a.img + '" alt="' + a.alt + '"></div>' +
      '</section>' +

      '<section class="band"><div class="cols"><div>' +
        '<p class="lead">' + a.intro + '</p><p>' + a.next + '</p>' +
      '<div style="border-left:2px solid var(--ink);padding-left:18px;margin:22px 0">' +
          '<p style="font-family:var(--serif);font-size:19px;color:var(--ink);margin:0">Proposed first-year support.</p></div>' +
          '<div class="list-rows"><div class="lrow"><span>Proposed mentor</span><span>' + a.mentor + '</span></div>' +
          '<div class="lrow"><span>Safeguarding</span><span>Checks and references completed before any award.</span></div></div>' +
      '</div><div>' +
        '<div class="kicker" style="margin-bottom:10px">The need</div>' +
        '<div class="bar dark" style="margin-bottom:16px"><div class="label"><b>Funding target</b><span>' + money(a.goal) + '</span></div>' +
          '<div class="track"><div class="fill" data-w="' + pct + '"></div></div><p class="small muted" style="margin:8px 0 0">Pre-launch request; no funds have been collected through this site.</p></div>' +
        '<div class="budget">' + budgetRows + '<div class="total"><span>Total</span><span>' + money(total) + '</span></div></div>' +
        '<a class="btn" href="#/give?to=' + id + '" style="width:100%;text-align:center;margin-top:16px">Add to giving waitlist</a>' +
        '<p class="small muted" style="margin-top:10px">Money is restricted to this file. Anything left over rolls into the library.</p>' +
      '</div></div></section>' +

      '<section class="band"><div class="kicker" style="margin-bottom:18px">The year ahead</div><div class="timeline">' + tl + '</div></section>' +

      (a.frames.length > 1 ? '<section class="band band--flush"><div class="wide-plate"><img src="' + a.frames[a.frames.length-1] + '" alt=""></div></section>' : '') +

      '<section class="band"><div class="cols"><div><h2 style="font-size:24px;margin-bottom:10px">Previous profile</h2><p class="small">' + prevName(id) + '</p><a class="link" href="#/artist/' + prevId(id) + '">Open</a></div>' +
      '<div><h2 style="font-size:24px;margin-bottom:10px">Next profile</h2><p class="small">' + nextName(id) + '</p><a class="link" href="#/artist/' + nextId(id) + '">Open</a></div></div></section>' +
      '</main>';
  }
  function idx(id){ return ORDER.indexOf(id); }
  function prevId(id){ return ORDER[(idx(id) - 1 + ORDER.length) % ORDER.length]; }
  function nextId(id){ return ORDER[(idx(id) + 1) % ORDER.length]; }
  function prevName(id){ return ARTISTS[prevId(id)].name; }
  function nextName(id){ return ARTISTS[nextId(id)].name; }

  function pagePrograms(){
    var progs = PROGRAMS.map(function(p, i){
      return '<div class="program reveal" data-d="' + (i + 1) + '"><div class="num">0' + (i + 1) + '</div><div><h3>' + p.t + '</h3><p>' + p.d + '</p></div>' +
        '<div class="meta"><b>Estimated cost</b>' + p.c + '</div></div>';
    }).join("");
    return '<main class="page-anim">' +
      '<section class="band"><div class="kicker">Arts programs</div>' +
      '<h1 id="h1" style="margin:16px 0 18px;max-width:18ch">Programs, and what each one plans to fund.</h1>' +
      '<p class="lead" style="max-width:56ch">Four programs for artists ages 12 to 19 who live in the United States. Financial need is considered individually, and we publish estimated costs so supporters can see what a contribution could help fund.</p></section>' +
      '<section class="band band--flush"><div class="wide-plate" style="height:210px"><img src="' + IMG.gear + '" alt="Donated musical instruments stacked in a workshop"></div></section>' +
      '<section class="band"><div class="programs">' + progs + '</div></section>' +
      '<section class="band"><div class="cols"><div class="reveal"><h2 style="font-size:26px;margin-bottom:14px">Who is eligible</h2>' +
        '<ul style="padding-left:17px;color:var(--ink-2);font-size:14px;margin:0"><li style="margin-bottom:8px">Ages 12 to 19 on the date of application.</li><li style="margin-bottom:8px">Financial need is reviewed as part of each application.</li><li style="margin-bottom:8px">Applicants must live in the United States.</li><li style="margin-bottom:8px">A nomination from a teacher, youth worker or arts practitioner.</li><li>No minimum grade, portfolio size or competition record.</li></ul></div>' +
        '<div class="reveal" data-d="1"><h2 style="font-size:26px;margin-bottom:14px">How decisions are made</h2>' +
        '<p style="font-size:14px">Our team reviews every nomination. Panels meet on the first Thursday of each month and include an arts practitioner, a trustee and a community representative.</p>' +
        '<p style="font-size:14px">Applicants hear back within three weeks. A refusal always names what was missing and invites a resubmission.</p>' +
        '<p style="font-size:14px;margin-bottom:0">Nothing is decided on grades, or on how polished the work already is.</p></div></div></section>' +
      '<section class="band"><div class="lawbar"><div><div class="kicker">Governance</div><h2 style="margin-top:10px">Our first-year plan</h2></div>' +
        '<p class="small muted" style="margin:0;max-width:36ch">Meridian Trust is a new foundation launching in Los Angeles on December 20, 2026.</p></div>' +
        '<p style="font-size:14px;max-width:64ch;margin-top:24px">We will share a financial summary after our first reporting period. Contact our team for information about the organization and available contribution documentation.</p></section>' +
        '<section class="band"><div class="split split--give"><div><div class="kicker">Give</div><h3 style="margin:10px 0">Support a program</h3>' +
        '<p style="margin-bottom:14px">Join the pre-launch list with a one-time or monthly gift in mind. Our team will confirm the next steps after launch.</p>' +
        '<div class="row-actions" style="margin-top:0"><a class="btn" href="#/give">Join the giving waitlist</a><a class="btn btn--ghost" href="#/give?tax=1">Ask about tax documentation</a></div></div>' +
        '<div><div class="kicker">Apply</div><h3 style="margin:10px 0">Start a nomination</h3>' +
        '<p style="margin-bottom:14px">Nominations open on the first of each month and close when the panel is full.</p>' +
        '<div class="row-actions" style="margin-top:0"><a class="btn btn--ghost" href="mailto:meridiantrust3@gmail.com?subject=Young%20artist%20nomination">Email to ask about nominations</a></div></div></div></section>' +
      '<section class="band" id="support"><div class="cols"><div><h2 style="font-size:26px;margin-bottom:8px">Talk to the office</h2>' +
        '<p class="small" style="margin-bottom:18px">We answer within two working days. For urgent safeguarding matters, call and ask for the duty officer.</p>' +
        '<div class="list-rows"><div class="lrow"><span>General</span><span>meridiantrust3@gmail.com</span></div><div class="lrow"><span>Grants</span><span>meridiantrust3@gmail.com</span></div>' +
        '<div class="lrow"><span>Service area</span><span>United States</span></div></div></div>' +
        '<div><h2 style="font-size:26px;margin-bottom:8px">Send a message</h2><div class="form">' +
        '<div class="field"><label>Name</label><input type="text" placeholder="Full name"></div>' +
        '<div class="field"><label>Email</label><input type="email" placeholder="you@example.com"></div>' +
        '<div class="field"><label>Subject</label><select><option>Funding inquiry</option><option>Nomination</option><option>Contribution</option><option>Press</option><option>Other</option></select></div>' +
        '<div class="field"><label>Message</label><textarea placeholder="Tell us what you need."></textarea></div>' +
        '<button class="btn" type="button">Send message</button></div></div></div></section></main>';
  }

  function pageLegal(params){
    var pr = ["Charity and governance|Board duties, nonprofit governance, restructuring, mergers and federal or state regulatory issues.",
      "Employment|Employment agreements, workplace investigations, disciplinary matters, discrimination claims and business transitions.",
      "Safeguarding|Policy drafting, background-check and reporting guidance, incident response, and regulatory inquiries.",
      "Estates and trusts|Will contests, estate and trust administration, and disputes involving charitable gifts."]
      .map(function(p, i){ var s = p.split("|");
        return '<div class="reveal" data-d="' + (i + 1) + '"><span class="n">0' + (i + 1) + '</span><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div>'; }).join("");

    var activeTab = params && params.get("section") === "partnership" ? "partnership" : "overview";
    return '<main class="page-anim">' + legalSubnav(activeTab) + '<section class="band band--flush"><div class="hero--law">' +
      '<div class="plate"><img src="' + IMG.law + '" alt="A law office interior with a desk and bookshelves"></div>' +
      '<div class="kicker">Meridian Legal &middot; Attorneys</div>' +
      '<h1 id="h1" style="margin:14px 0 18px;font-size:40px">Counsel for organizations that work with people.</h1>' +
      '<p class="lead" style="max-width:58ch">A partner-led practice acting for charities, funders, arts organizations and the families they serve. We advise on matters with real exposure \u2014 contracts, safeguarding, employment, estates and trusts \u2014 before decisions are made.</p>' +
      '<div class="row-actions"><a class="btn" href="#/legal?section=partnership">Become a partner</a><a class="btn btn--ghost" href="#/legal?section=practice">Practice areas</a></div></div></section>' +
      '<section class="band band--tight"><div class="list-rows"><div class="lrow"><span>Service area</span><span>United States</span></div>' +
      '<div class="lrow"><span>Attorney admissions</span><span>Vary by jurisdiction; ask us about your matter.</span></div></div></section>' +
      '<section class="band" id="practice">' + sectionHead("Instructions", "Practice areas", "Federal and state matters handled in jurisdictions where our attorneys are admitted.") +
      '<div class="practice">' + pr + '</div></section>' +
      '<section class="band band--flush"><div class="wide-plate" style="height:180px"><img src="' + IMG.board + '" alt="A long conference table in a meeting room"></div></section>' +
      '<section class="band"><div class="lawband"><h2 style="margin-bottom:12px">How we work</h2>' +
      '<p style="font-size:14px;max-width:60ch">Every instruction is led by a partner from the first call. We give a written scope and fee estimate before work starts, and we do not bill for the time it takes to explain our own invoice.</p>' +
      '<p style="font-size:14px;max-width:60ch;margin-bottom:0">Where a matter suits fixed fees or a capped monthly retainer, we will say so. Where it does not, we will say that too.</p></div></section>' +
      '<section class="band">' + sectionHead("Transparency", "Fees", "Indicative rates, exclusive of applicable taxes and expenses.") +
      '<div class="list-rows"><div class="lrow"><span>Partner, hourly</span><span>$310</span></div><div class="lrow"><span>Senior attorney, hourly</span><span>$225</span></div>' +
      '<div class="lrow"><span>Employment agreement review, fixed</span><span>$480</span></div><div class="lrow"><span>Governance health check, fixed</span><span>$1,250</span></div>' +
      '<div class="lrow"><span>Nonprofit retainer, monthly</span><span>From $650</span></div></div>' +
      '<p class="small muted" style="margin-top:18px">First consultation is thirty minutes at no charge for charitable organizations with annual revenue under $250,000.</p></section>' +
      '<section class="band">' + sectionHead("People", "The partners", "Contact us for attorney admission details relevant to your matter.") +
      '<div class="counsel"><div><h4>Rosalind Achebe</h4><p class="muted">Nonprofit governance and charitable organizations.</p></div>' +
      '<div><h4>Martin Lowry</h4><p class="muted">Employment and workplace matters.</p></div>' +
      '<div><h4>Priya Ramanathan</h4><p class="muted">Safeguarding and regulatory matters.</p></div></div></section>' +
      '<section class="band" id="partnership"><div class="cols"><div><h2 style="font-size:26px;margin-bottom:12px">Partnership inquiries</h2>' +
      '<p class="small" style="margin-bottom:18px">Tell us about the partnership you have in mind. A member of our team will be assigned to your inquiry and contact you for any further information.</p>' +
      '<div class="list-rows"><div class="lrow"><span>Email</span><span>meridiantrust3@gmail.com</span></div>' +
      '<div class="lrow"><span>Service area</span><span>United States</span></div></div>' +
      '<p class="small muted" style="margin-top:18px">Professional rules and attorney admissions vary by jurisdiction. Contact us to confirm whether we can assist with your matter.</p></div>' +
      '<div><form class="form" id="partner-form"><div class="field"><label for="partner-name">Name</label><input id="partner-name" name="name" type="text" placeholder="Full name" required></div>' +
      '<div class="field"><label for="partner-org">Organization</label><input id="partner-org" name="organization" type="text" placeholder="Organization name" required></div>' +
      '<div class="field"><label for="partner-email">Email</label><input id="partner-email" name="email" type="email" placeholder="you@example.com" required></div>' +
      '<div class="field"><label for="partner-type">Partnership type</label><select id="partner-type" name="type" required><option value="" selected disabled>Select one</option><option>Referral partnership</option><option>Legal services partnership</option><option>Community or charity partnership</option><option>Other</option></select></div>' +
      '<div class="field"><label for="partner-details">Tell us about your proposal</label><textarea id="partner-details" name="details" placeholder="Briefly describe the partnership you are requesting."></textarea></div>' +
      '<button class="btn" type="submit">Request a partnership</button>' +
      '<p class="note muted" id="partner-status" role="status" aria-live="polite" style="margin:2px 0 0">Your email app will open with these details. Send the email to submit your request. An assigned team member will follow up for any further information. This inquiry does not create an attorney\u2013client relationship.</p></form></div></div></section></main>';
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
      '<p class="lead">We work with charities, funders, arts organizations and families on governance, employment, safeguarding, estates and trusts.</p>' +
      '<a class="btn" href="#/legal?section=practice">Explore our practice</a></div>' +
      '<div class="firm-hero-image"><img src="' + IMG.board + '" alt="A conference table prepared for a legal team meeting"></div></section>' +
      '<section class="firm-stats" aria-label="Meridian Legal at a glance">' +
      '<div class="firm-stat"><b>4</b><span>core practice areas</span></div>' +
      '<div class="firm-stat"><b>Partner-led</b><span>on every instruction</span></div>' +
      '<div class="firm-stat"><b>30 min</b><span>no-charge first consultation for eligible charities</span></div>' +
      '<div class="firm-stat"><b>$250k</b><span>annual revenue threshold for the no-charge consultation</span></div></section>' +
      '<section class="band"><div class="firm-purpose"><div class="kicker">Practice with purpose</div>' +
      '<h2>Clear advice, led by a partner.</h2>' +
      '<p>Every instruction is partner-led from the first call. We set out the scope and fee estimate before work begins, and explain the options in plain terms so organizations can make informed decisions.</p></div></section>' +
      '<section class="band">' + sectionHead("Our work", "Areas of focus", "Practical legal support across the decisions that shape organizations and families.") +
      '<div class="firm-cards"><article class="firm-card"><span>01</span><h3>Charity and governance</h3><p>Board duties, nonprofit governance, restructuring, mergers and federal or state regulatory issues.</p></article>' +
      '<article class="firm-card"><span>02</span><h3>Employment</h3><p>Employment agreements, settlement agreements, workplace investigations, discrimination claims and business transitions.</p></article>' +
      '<article class="firm-card"><span>03</span><h3>Safeguarding</h3><p>Policy drafting, incident response, background-check and reporting guidance, and regulatory inquiries.</p></article>' +
      '<article class="firm-card"><span>04</span><h3>Estates and trusts</h3><p>Will contests, estate and trust administration, and disputes involving charitable gifts.</p></article></div></section>' +
      '<section class="band"><div class="firm-cta"><div><div class="kicker">Work with us</div><h2>Start a conversation.</h2><p>Tell us about a partnership or legal matter and an assigned team member will follow up.</p></div>' +
      '<a class="btn" href="#/legal?section=partnership">Partnership inquiries</a></div></section></main>';
  }

  function wireLegal(){
    var form = document.getElementById("partner-form");
    if(!form) return;
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var name = form.querySelector("#partner-name").value.trim();
      var organization = form.querySelector("#partner-org").value.trim();
      var email = form.querySelector("#partner-email").value.trim();
      var type = form.querySelector("#partner-type").value;
      var details = form.querySelector("#partner-details").value.trim();
      var subject = encodeURIComponent("Partnership request from " + organization);
      var body = encodeURIComponent("Name: " + name + "\nOrganization: " + organization + "\nEmail: " + email + "\nPartnership type: " + type + "\n\nProposal details:\n" + details);
      var status = document.getElementById("partner-status");
      status.textContent = "Your email app should open with the request. Send the email to submit it. A member of our team will be assigned to follow up with you for any further information.";
      window.location.href = "mailto:meridiantrust3@gmail.com?subject=" + subject + "&body=" + body;
    });
  }

  var D = { amount:50, monthly:false, to:"general", taxInfoInquiry:false };

  function allocationOptions(){
    var o = '<option value="general">Where it is needed most</option><optgroup label="Programs">';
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
      if(D.amount >= left) return 'After launch, a confirmed contribution of <b>' + money(D.amount) + '</b> could cover the remaining funding target for ' + a.name + '.';
      return 'After launch, if confirmed, a contribution of <b>' + money(D.amount) + '</b> could bring this request to ' + Math.min(100, Math.round((a.raised + D.amount) / a.goal * 100)) + '%. ' + money(Math.max(0, left - D.amount)) + ' would remain.';
    }
    return 'After launch, if confirmed, a gift of <b>' + money(D.amount) + '</b> could fund about ' + n + ' ' + label + '.';
  }

  function pageGive(params){
    if(params.get("to")) D.to = params.get("to");
    D.taxInfoInquiry = params.get("tax") === "1";
    return '<main class="page-anim"><section class="band"><div class="kicker">Pre-launch giving &middot; Los Angeles &middot; December 20, 2026</div>' +
      '<h1 id="h1" style="margin:16px 0 16px;max-width:20ch">Join the giving waitlist.</h1>' +
      '<p class="lead" style="max-width:54ch">Choose an intended amount and what you would like it to support. This registers interest only; no payment is taken here. Email the reference to our team, and they will reply after launch with next steps.</p></section>' +
      '<section class="band"><div class="cols"><div>' +
        '<div class="widget"><div class="widget-head"><h3>Pre-launch giving request</h3><p>This is a waitlist request, not a payment.</p></div>' +
        '<div class="widget-body" id="wbody">' +
          '<div class="seg" role="group" aria-label="Frequency">' +
            '<button type="button" data-freq="one" aria-pressed="' + (!D.monthly) + '">One-time</button>' +
            '<button type="button" data-freq="month" aria-pressed="' + (D.monthly) + '">Monthly</button></div>' +
          '<div class="amounts" role="group" aria-label="Preset amounts">' +
            [15,25,50,100,250,500].map(function(v){ return '<button type="button" data-amt="' + v + '" aria-pressed="' + (D.amount === v) + '">$' + v + '</button>'; }).join("") +
          '</div>' +
          '<div class="custom"><span>$</span><input id="custom" type="number" min="1" step="1" placeholder="Other amount" value="' + (D.amount) + '"></div>' +
          '<div class="field"><label for="alloc">I would like my contribution to support</label><select id="alloc">' + allocationOptions() + '</select></div>' +
          '<div class="impact" id="impact">' + impactText() + '</div>' +
          '<button class="btn" id="request" type="button" style="width:100%;text-align:center;margin-top:16px">Get a waitlist reference</button>' +
          '<p class="note muted" style="margin:10px 0 0">Email the reference and your chosen cause to our team. They will contact you after launch to arrange any contribution.</p>' +
        '</div></div>' +
      '</div><div>' +
        '<div class="kicker" style="margin-bottom:12px">Estimated program costs</div>' +
        '<div class="list-rows">' + PROGRAMS.map(function(p){ return '<div class="lrow"><span>' + p.t + '</span><span>' + p.c + '</span></div>'; }).join("") + '</div>' +
        '<div class="kicker" style="margin:24px 0 12px">Other ways</div>' +
        '<div class="list-rows"><div class="lrow"><span>ACH bank transfer</span><span>Discuss after launch</span></div>' +
        '<div class="lrow"><span>Legacy contribution</span><span>Discuss after launch</span></div>' +
        '<div class="lrow"><span>Give in memory</span><span>Discuss after launch</span></div>' +
        '<div class="lrow"><span>Employer matching</span><span>Discuss after launch</span></div></div>' +
        '<p class="small muted" style="margin-top:20px">Our team will reply after December 20, 2026, to arrange any contribution and provide applicable documentation.</p>' +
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
    var cadence = D.monthly ? ' monthly' : ' one-time';
    var subject = encodeURIComponent('Pre-launch giving waitlist ' + ref);
    var body = encodeURIComponent('Hello Meridian Trust team,\n\nI would like to register interest in a ' + money(D.amount) + cadence + ' contribution after the December 20, 2026 launch.\nReference: ' + ref + '\nI would like it to support: ' + dest + '\n' + (D.taxInfoInquiry ? '\nI would also like information about contribution and tax documentation.\n' : '') + '\nI understand this is a waitlist request and no payment has been made. Please reply with the next steps after launch.\n\nMy name and contact details:\n');
    var mailto = 'mailto:meridiantrust3@gmail.com?subject=' + subject + '&body=' + body;
    wb.innerHTML = '<div class="done"><h3>Pre-launch request</h3>' +
      '<p>This registers interest in a ' + money(D.amount) + cadence + ' contribution for ' + dest + ' after the December 20, 2026 launch. No payment has been made. Email our team with the reference below and they will reply with next steps.</p>' +
      (D.taxInfoInquiry ? '<p class="small">Your email will also ask for information about contribution and tax documentation.</p>' : '') +
      '<p class="ref">' + ref + '</p>' +
      '<p><a class="btn" href="' + mailto + '">Email the team</a></p>' +
      '<p class="small muted">Or email <a href="mailto:meridiantrust3@gmail.com">meridiantrust3@gmail.com</a> and include your reference and what you would like your contribution to support.</p>' +
      '<div class="row-actions" style="margin-top:14px"><a class="btn btn--ghost" href="#/talent">Back to the inaugural cohort</a></div></div>';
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
    else if(page === "programs") view.innerHTML = pagePrograms();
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

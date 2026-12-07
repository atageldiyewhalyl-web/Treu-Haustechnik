/* Ratgeber articles, German (the public wording). Rules: no prices, no subsidy figures, no promises the
   business has not made elsewhere on the site; {phone} is filled in from lib/site.ts; links are written
   as [label](/path or https://…) inside paragraphs and list items.
   Before launch the owner should read each article once: they speak in his name. */
import type { PostSlug, PostText } from '.';

export const de: Record<PostSlug, PostText> = {
  'wasserleitungen-frost-schuetzen': {
    title: 'Wasserleitungen vor Frost schützen: So vermeiden Sie einen Rohrbruch',
    description: 'Frost und Wasserleitungen: welche Stellen im Haus gefährdet sind, wie Sie Außenwasserhahn und Leitungen winterfest machen und was bei einer eingefrorenen Leitung zu tun ist.',
    excerpt: 'Eine einzige Frostnacht reicht, damit eine Leitung im kalten Keller oder am Außenwasserhahn platzt. Mit ein paar Handgriffen vor dem Winter lässt sich das fast immer verhindern.',
    alt: 'Undichte Wasserleitung unter einer Küchenspüle',
    takeaways: [
      'Gefährdet sind vor allem Leitungen in unbeheizten Räumen, in Außenwänden und der Außenwasserhahn.',
      'Den Außenwasserhahn vor dem ersten Frost innen absperren und die Leitung leer laufen lassen.',
      'Die Heizung im Winter nie ganz abschalten, auch nicht im Urlaub. Und wissen, wo der Hauptabsperrhahn ist.',
    ],
    sections: [
      {
        heading: 'Warum Frost Leitungen sprengt',
        text: [
          'Wasser dehnt sich beim Gefrieren um rund neun Prozent aus. Steht es in einer Leitung, entsteht ein enormer Druck, dem auch Metallrohre nicht standhalten. Oft merken Sie den Schaden erst beim Auftauen, wenn das Wasser aus dem Riss läuft.',
          'Auch in der milden Rheinebene gibt es jeden Winter Frostnächte. Kritisch wird es dort, wo Leitungen kalt liegen und das Wasser lange steht.',
        ],
      },
      {
        heading: 'Diese Stellen sind gefährdet',
        list: [
          'Der Außenwasserhahn an Hauswand, Terrasse oder Garten',
          'Leitungen in unbeheizten Kellerräumen, Garagen, Gartenhäusern und auf dem Dachboden',
          'Leitungen, die in oder an Außenwänden verlaufen',
          'Räume, die im Winter selten genutzt werden, etwa ein Gästezimmer oder eine Einliegerwohnung',
          'Leitungen in der Nähe von Kellerfenstern oder Lüftungsöffnungen, die im Frost offen stehen',
        ],
      },
      {
        heading: 'Den Außenwasserhahn winterfest machen',
        text: ['Der Außenwasserhahn ist die häufigste Frostfalle. So machen Sie ihn vor dem ersten Frost sicher:'],
        list: [
          'Schließen Sie das Absperrventil der Außenleitung im Haus. Es sitzt meist im Keller, kurz bevor die Leitung durch die Wand geht.',
          'Öffnen Sie den Hahn draußen, damit das restliche Wasser ablaufen kann. Hat das Ventil innen eine kleine Entleerungsschraube, öffnen Sie auch diese kurz.',
          'Lassen Sie den Außenhahn den Winter über offen. So kann sich kein Druck aufbauen, falls doch ein Rest Wasser gefriert.',
          'Nehmen Sie Gartenschlauch und Kupplungsstücke ab, damit im Anschluss kein Wasser steht.',
        ],
        more: ['Es gibt auch frostsichere Außenarmaturen, bei denen das Ventil innerhalb der warmen Wand sitzt. Wer seinen Außenhahn ohnehin erneuern möchte, kann darüber nachdenken.'],
      },
      {
        heading: 'Im Haus: Wärme ist der beste Frostschutz',
        list: [
          'Lassen Sie die Heizung im Winter eingeschaltet. Moderne Regelungen haben eine Frostschutzfunktion, die aber nur arbeitet, wenn die Anlage Strom hat und nicht ganz ausgeschaltet ist.',
          'Drehen Sie Heizkörper in selten genutzten Räumen nicht auf null, sondern auf das Sternsymbol. Das ist die Frostschutzstellung und hält den Raum bei etwa sechs Grad.',
          'Halten Sie Kellerfenster und Türen zu unbeheizten Räumen bei Frost geschlossen.',
          'Dämmen Sie freiliegende Leitungen in kalten Räumen mit Rohrisolierung aus dem Baumarkt. Das verzögert das Auskühlen deutlich, ersetzt bei strengem Frost aber keine Wärme.',
        ],
        image: { src: '/assets/img/notfall-heizung.jpg', alt: 'Hand stellt ein Raumthermostat neben einem Heizkörper ein', caption: 'Nicht ganz abschalten: Die Frostschutzstellung hält auch ungenutzte Räume über null Grad.' },
      },
      {
        heading: 'Wenn Sie länger verreisen oder ein Haus leer steht',
        text: [
          'Wer über die Feiertage verreist, sollte die Heizung auf eine niedrige Temperatur stellen, aber nicht abschalten. Steht ein Haus oder eine Wohnung länger leer, gibt es zwei sichere Wege: das Gebäude ausreichend beheizen oder das Wasser am Hauptabsperrhahn abstellen und die Leitungen entleeren.',
          'Viele Wohngebäudeversicherungen verlangen in ihren Bedingungen genau das. Wer ein leerstehendes Gebäude im Winter weder beheizt noch entleert, riskiert im Schadensfall Ärger mit der Versicherung. Ein Blick in die eigenen Vertragsbedingungen lohnt sich.',
        ],
      },
      {
        heading: 'Wissen, wo der Hauptabsperrhahn ist',
        text: [
          'Platzt eine Leitung, zählt jede Minute. Suchen Sie den Hauptabsperrhahn deshalb jetzt, nicht erst im Notfall. Er sitzt meist im Keller oder Hausanschlussraum direkt neben der Wasseruhr.',
          'Drehen Sie ihn einmal zu und wieder auf. Ein Ventil, das jahrelang nicht bewegt wurde, sitzt manchmal fest. Dann ist es besser, Sie merken das jetzt und lassen es tauschen, als wenn das Wasser schon läuft.',
        ],
      },
      {
        heading: 'Leitung eingefroren: was Sie tun können',
        text: ['Kommt aus einem Hahn kein Wasser mehr oder nur ein dünner Strahl, obwohl der Rest des Hauses normal läuft, ist die Leitung vermutlich eingefroren. Dann gilt:'],
        list: [
          'Öffnen Sie den betroffenen Hahn, damit das Tauwasser abfließen kann.',
          'Erwärmen Sie die Leitung langsam, zum Beispiel mit einem Föhn oder warmen, feuchten Tüchern. Beginnen Sie auf der Seite des Wasserhahns und arbeiten Sie sich zur gefrorenen Stelle vor.',
          'Verwenden Sie niemals offenes Feuer wie eine Lötlampe oder einen Gasbrenner. Das ist brandgefährlich und kann das Rohr beschädigen.',
          'Liegt die Leitung in der Wand oder kommen Sie nicht heran, versuchen Sie nichts mit Gewalt.',
        ],
        more: ['Achten Sie beim Auftauen auf Tropfen oder nasse Stellen. Ein Riss zeigt sich oft erst, wenn das Eis schmilzt.'],
      },
      {
        heading: 'Rohrbruch: die ersten Schritte',
        list: [
          'Drehen Sie sofort den Hauptabsperrhahn zu.',
          'Kommt Wasser in die Nähe von Steckdosen, Leitungen oder Geräten, schalten Sie die Sicherung für diesen Bereich aus.',
          'Fangen Sie das Wasser auf, so gut es geht, und räumen Sie Möbel und Wertsachen aus dem nassen Bereich.',
          'Machen Sie Fotos vom Schaden, bevor aufgeräumt wird. Die braucht Ihre Versicherung.',
          'Rufen Sie einen Fachbetrieb, damit die Leitung dicht gemacht und geprüft wird.',
        ],
        more: ['Fällt bei Frost auch die Heizung aus, finden Sie in unserem Beitrag [Heizung fällt aus](/ratgeber/heizung-faellt-aus-was-tun) die wichtigsten Punkte zum Selbstprüfen. Wie Sie die Heizung vor dem Winter durchchecken, zeigt unser [Heizungscheck](/ratgeber/heizung-winterfit-machen).'],
        cta: {
          icon: 'droplets',
          title: 'Rohrbruch oder eingefrorene Leitung?',
          text: 'Bei einem Rohrbruch erreichen Sie unseren Notdienst rund um die Uhr. Für alles, was nicht sofort sein muss, schreiben Sie uns kurz, wo die Leitung liegt, gern mit Foto, dann melden wir uns.',
          inquiry: 'Anfrage stellen',
          more: { label: 'Zum Notdienst', href: '/notdienst' },
        },
      },
    ],
    faq: [
      { q: 'Ab welcher Temperatur frieren Wasserleitungen ein?', a: 'Wasser gefriert bei null Grad. Gefährlich wird es, wenn ein Raum oder eine Außenwand über längere Zeit unter den Gefrierpunkt auskühlt, etwa in einem unbeheizten Keller, einer Garage oder am Außenwasserhahn. Eine kurze frostige Nacht reicht dort oft schon.' },
      { q: 'Muss ich den Außenwasserhahn im Winter abstellen?', a: 'Ja, wenn es keine frostsichere Armatur ist. Schließen Sie das Absperrventil der Außenleitung im Haus, öffnen Sie den Hahn draußen, lassen Sie die Leitung leer laufen und den Hahn den Winter über offen.' },
      { q: 'Darf ich die Heizung im Urlaub ausschalten?', a: 'Im Winter besser nicht. Stellen Sie die Heizung auf eine niedrige Temperatur oder die Thermostate auf die Frostschutzstellung mit dem Sternsymbol. So bleiben die Räume über null Grad und die Leitungen sind geschützt.' },
      { q: 'Wie taue ich eine eingefrorene Leitung auf?', a: 'Hahn öffnen und die Leitung langsam mit einem Föhn oder warmen Tüchern erwärmen, von der Hahnseite her. Niemals offenes Feuer verwenden. Liegt die Leitung in der Wand oder sind Sie unsicher, rufen Sie einen Fachbetrieb.' },
      { q: 'Was mache ich bei einem Rohrbruch zuerst?', a: 'Sofort den Hauptabsperrhahn zudrehen, bei Wasser in der Nähe von Elektrik die Sicherung für diesen Bereich ausschalten und den Schaden fotografieren. Danach einen Fachbetrieb rufen, der die Leitung abdichtet und prüft.' },
    ],
  },
  'heizungswartung': {
    title: 'Heizungswartung: Warum sich der jährliche Termin lohnt',
    description: 'Jährliche Heizungswartung: was dabei gemacht wird, warum sie Ausfällen vorbeugt, was der Schornsteinfeger prüft und welche Pflichten es gibt.',
    excerpt: 'Die Heizung läuft, also wird schon alles in Ordnung sein? Eine regelmäßige Wartung hält die Anlage sicher und sparsam und verhindert, dass sie ausgerechnet an einem kalten Wochenende ausfällt.',
    alt: 'Heizungsbauer bei der Wartung einer Gastherme',
    takeaways: [
      'Hersteller empfehlen in der Regel eine jährliche Wartung, und für die Garantie ist sie oft Voraussetzung.',
      'Bei der Wartung werden Brenner, Wärmetauscher und Sicherheitseinrichtungen gereinigt, geprüft und richtig eingestellt.',
      'Der Schornsteinfeger prüft im gesetzlichen Auftrag vor allem die Abgasführung. Eine Wartung ersetzt er nicht.',
    ],
    sections: [
      {
        heading: 'Warum eine Heizung regelmäßig gewartet werden sollte',
        text: [
          'In der kalten Jahreszeit läuft eine Heizung fast jeden Tag viele Stunden. Dabei lagern sich Verbrennungsrückstände ab, Dichtungen altern und Einstellungen verschieben sich langsam. Das merken Sie nicht sofort, aber die Anlage verbraucht mehr Energie und wird anfälliger für Störungen.',
          'Bei der Wartung fallen Verschleißteile auf, bevor sie kaputtgehen. So können Sie den Austausch in Ruhe planen und stehen nicht an einem frostigen Januarabend ohne Heizung da.',
          'Dazu kommt die Garantie. Viele Hersteller setzen in ihren Bedingungen eine regelmäßige, fachgerechte Wartung voraus. Bewahren Sie die Wartungsprotokolle deshalb gut auf.',
        ],
      },
      {
        heading: 'Was bei der Wartung gemacht wird',
        text: ['Der genaue Umfang hängt von der Heizung ab. Bei einer Gas-Brennwertheizung gehören in der Regel dazu:'],
        list: [
          'Reinigung von Brenner und Wärmetauscher',
          'Prüfung von Zündung und Flammenüberwachung',
          'Kontrolle des Gasanschlussdrucks und der Dichtheit am Gerät',
          'Messung der Abgaswerte und Einstellung der Verbrennung',
          'Reinigung von Kondensatablauf und Siphon',
          'Prüfung von Ausdehnungsgefäß, Sicherheitsventil und Anlagendruck',
          'Kontrolle von Pumpe, Regelung und Fehlerspeicher',
        ],
        more: ['Bei einer Ölheizung kommen unter anderem Düse und Ölfilter hinzu. Bei einer Wärmepumpe werden vor allem das Außengerät, der Kondensatablauf, die Einstellungen, das Ausdehnungsgefäß und die elektrischen Anschlüsse geprüft. Alle Werte werden in einem Protokoll festgehalten.'],
        image: { src: '/assets/img/blog-wartung-therme.jpg', alt: 'Fachkraft prüft eine geöffnete Gastherme', caption: 'Bei der Wartung werden Brenner und Wärmetauscher gereinigt und die Verbrennung neu eingestellt.', credit: 'МОБО / Pexels' },
      },
      {
        heading: 'Wartung und Schornsteinfeger: der Unterschied',
        text: ['Viele verwechseln die beiden Termine. Der bevollmächtigte Bezirksschornsteinfeger kommt im gesetzlichen Auftrag. Er prüft unter anderem, ob die Abgase sicher abgeführt werden, und misst bei bestimmten Anlagen die Emissionen. Wie oft er kommt, hängt von der Art der Heizung ab. Die Wartung durch den Fachbetrieb geht darüber hinaus:'],
        table: {
          head: ['Aufgabe', 'Schornsteinfeger', 'Wartung durch den Fachbetrieb'],
          rows: [
            ['Abgasführung und Sicherheit prüfen', 'Ja', 'Ja, im Rahmen der Wartung'],
            ['Emissionen messen', 'Bei bestimmten Anlagen', 'Abgaswerte zur Einstellung'],
            ['Brenner und Wärmetauscher reinigen', 'Nein', 'Ja'],
            ['Verschleißteile tauschen', 'Nein', 'Ja'],
            ['Einstellungen optimieren', 'Nein', 'Ja'],
          ],
        },
      },
      {
        heading: 'Gesetzliche Pflichten für größere Gebäude',
        text: [
          'Für Gebäude mit mindestens sechs Wohnungen schreibt das Gebäudemodernisierungsgesetz zusätzliche Prüfungen vor. Gas- und Ölheizungen und andere wassergeführte Heizungen, die keine Wärmepumpen sind, müssen einmal geprüft und optimiert werden. Bei Anlagen, die vor dem 1. Oktober 2009 eingebaut wurden, läuft die Frist bis zum 30. September 2027 ([§ 60b](https://www.gesetze-im-internet.de/geg/__60b.html)).',
          'Wärmepumpen, die seit 2024 in solchen Gebäuden eingebaut wurden, brauchen nach der ersten vollständigen Heizperiode, spätestens zwei Jahre nach der Inbetriebnahme, eine Betriebsprüfung ([§ 60a](https://www.gesetze-im-internet.de/geg/__60a.html)). Für Eigentümergemeinschaften und Vermieter lohnt es sich, diese Prüfungen mit der regulären Wartung zu verbinden.',
          'Für Einfamilienhäuser gibt es keine gesetzliche Wartungspflicht. Die Gründe für eine regelmäßige Wartung gelten dort aber genauso.',
        ],
      },
      {
        heading: 'Der beste Zeitpunkt',
        text: [
          'Ideal ist das späte Frühjahr oder der Sommer, wenn die Heizung wenig zu tun hat und Termine leichter zu bekommen sind. Wer den Termin verpasst hat, sollte ihn so früh wie möglich in der Heizperiode nachholen.',
          'Bis dahin können Sie mit unserem [Heizungscheck](/ratgeber/heizung-winterfit-machen) selbst prüfen, ob alles normal läuft. Werden einzelne Räume nicht richtig warm, lesen Sie unseren Beitrag zum [hydraulischen Abgleich](/ratgeber/hydraulischer-abgleich).',
        ],
        cta: {
          icon: 'wrench',
          title: 'Wartungstermin vereinbaren',
          text: 'Wir warten Gas- und Ölheizungen in Mannheim und Umgebung. Schreiben Sie uns kurz, welche Heizung Sie haben und wann die letzte Wartung war, dann melden wir uns mit einem Terminvorschlag.',
          inquiry: 'Wartung anfragen',
          more: { label: 'Mehr zu Gas- und Ölheizungen', href: '/heizung#gasheizung' },
        },
      },
    ],
    faq: [
      { q: 'Wie oft muss eine Heizung gewartet werden?', a: 'Die meisten Hersteller empfehlen eine Wartung einmal im Jahr. Eine allgemeine gesetzliche Pflicht für Einfamilienhäuser gibt es nicht, für die Garantie ist die regelmäßige Wartung aber oft Voraussetzung. In größeren Gebäuden schreibt das Gesetz zusätzliche Prüfungen vor.' },
      { q: 'Ist die Wartung bei einer neuen Heizung schon nötig?', a: 'Ja. Gerade in den ersten Jahren ist sie wichtig, weil viele Hersteller sie für die Garantie voraussetzen. Bei der ersten Wartung lassen sich außerdem die Einstellungen an das Haus und Ihr Heizverhalten anpassen.' },
      { q: 'Ersetzt der Schornsteinfeger die Wartung?', a: 'Nein. Der Schornsteinfeger prüft im gesetzlichen Auftrag vor allem die sichere Abgasführung und bei bestimmten Anlagen die Emissionen. Gereinigt, eingestellt und repariert wird bei der Wartung durch den Fachbetrieb.' },
      { q: 'Brauchen Wärmepumpen auch eine Wartung?', a: 'Ja, auch wenn sie weniger Pflege brauchen als eine Gas- oder Ölheizung. Geprüft werden vor allem das Außengerät, der Kondensatablauf, die Einstellungen und das Ausdehnungsgefäß. In Gebäuden mit mindestens sechs Wohnungen ist für neue Wärmepumpen zusätzlich eine Betriebsprüfung vorgeschrieben.' },
      { q: 'Was kann ich zwischen zwei Wartungen selbst tun?', a: 'Prüfen Sie zu Beginn der Heizperiode den Anlagendruck, entlüften Sie gluckernde Heizkörper und achten Sie auf Störungsmeldungen im Display. Eine ausführliche Checkliste finden Sie in unserem Beitrag zum Heizungscheck vor dem Winter.' },
    ],
  },

  'hydraulischer-abgleich': {
    title: 'Hydraulischer Abgleich: Wann er sich lohnt und wann er Pflicht ist',
    // Search Console (Nov 2026): "hydraulischer abgleich sinnvoll", "… wie oft", "… pflicht"
    metaTitle: 'Hydraulischer Abgleich: Wann sinnvoll, wann Pflicht, wie oft?',
    description: 'Räume ungleich warm, Heizkörper rauschen? Wann ein hydraulischer Abgleich sinnvoll ist, wann er Pflicht ist, wie er abläuft und ob er wiederholt werden muss.',
    excerpt: 'Ein Heizkörper wird glühend heiß, der im Nachbarzimmer bleibt lauwarm, und in den Leitungen rauscht es. Oft fehlt dann der hydraulische Abgleich. Wir erklären, was dahintersteckt und wann er vorgeschrieben ist.',
    alt: 'Heizkörper unter einem Sprossenfenster in einem Altbau',
    takeaways: [
      'Beim hydraulischen Abgleich wird jeder Heizkörper so eingestellt, dass er genau die Wassermenge bekommt, die sein Raum braucht.',
      'Ungleich warme Räume, Fließgeräusche und eine Heizung, die ständig mit hohen Temperaturen läuft, sind typische Anzeichen dafür, dass er fehlt.',
      'In Gebäuden mit mindestens sechs Wohnungen ist er beim Einbau einer neuen Heizung vorgeschrieben. Für eine Wärmepumpe ist er in jedem Haus die Grundlage.',
    ],
    sections: [
      {
        heading: 'Was beim hydraulischen Abgleich passiert',
        text: [
          'Das Heizungswasser nimmt immer den Weg des geringsten Widerstands. Heizkörper nah an der Pumpe bekommen deshalb viel warmes Wasser ab, weit entfernte oder große Heizkörper zu wenig. Viele Anlagen gleichen das aus, indem die Pumpe stärker läuft und die Vorlauftemperatur höher eingestellt wird. Das funktioniert, kostet aber unnötig Energie.',
          'Beim hydraulischen Abgleich wird zuerst berechnet, wie viel Wärme jeder Raum tatsächlich braucht. Danach wird an jedem Heizkörperventil die passende Durchflussmenge eingestellt, und Pumpe und Vorlauftemperatur werden angepasst. Am Ende bekommt jeder Raum so viel Wärme wie nötig, und die Heizung kommt mit niedrigeren Temperaturen aus.',
        ],
      },
      {
        heading: 'Woran Sie merken, dass er fehlt',
        list: [
          'Einige Räume werden schnell zu warm, andere kaum warm, obwohl alle Thermostate gleich stehen.',
          'Die Heizkörper rauschen, pfeifen oder gluckern, auch nach dem Entlüften.',
          'Heizkörper weit weg von der Heizung, etwa im Dachgeschoss, werden als letzte warm.',
          'Die Heizung läuft mit hoher Vorlauftemperatur, damit auch der kälteste Raum warm wird.',
          'Nach einem Heizungstausch passt das neue Gerät nicht richtig zu den alten Heizkörpern.',
        ],
        image: { src: '/assets/img/blog-abgleich-ventil.jpg', alt: 'Installateur schließt einen Heizkörper an', caption: 'Beim Abgleich werden die Heizkörperventile neu eingestellt und alte Ventile bei Bedarf getauscht.', credit: 'Sergei Starostin / Pexels' },
      },
      {
        heading: 'So läuft der Abgleich ab',
        list: [
          'Das Haus wird aufgenommen: Raumgrößen, Fenster, Dämmung und alle Heizkörper mit ihrer Größe.',
          'Für jeden Raum wird die Heizlast berechnet, also die Wärme, die er an kalten Tagen braucht.',
          'Daraus ergibt sich für jeden Heizkörper die nötige Wassermenge. Dabei zeigt sich auch, ob die vorhandenen Heizkörper bei niedriger Vorlauftemperatur ausreichen.',
          'Die Thermostatventile werden voreingestellt. Alte Ventile ohne Einstellmöglichkeit werden gegen voreinstellbare getauscht.',
          'Zum Schluss werden Pumpe, Heizkurve und Vorlauftemperatur angepasst und alle Werte dokumentiert.',
        ],
        more: ['Die Fachregeln unterscheiden zwei Verfahren. Beim vereinfachten Verfahren A wird die Heizlast abgeschätzt, beim genaueren Verfahren B wird sie für jeden Raum berechnet. Wo der Abgleich gesetzlich vorgeschrieben ist, gilt Verfahren B oder ein gleichwertiges Verfahren.'],
        cta: {
          icon: 'radiator',
          title: 'Ungleich warme Räume?',
          text: 'Wir prüfen, ob bei Ihrer Heizung ein hydraulischer Abgleich fehlt, und stellen die Anlage so ein, dass jeder Raum warm wird. Schreiben Sie uns kurz, welche Räume betroffen sind.',
          inquiry: 'Abgleich anfragen',
          more: { label: 'Mehr zur Heizung', href: '/heizung' },
        },
      },
      {
        heading: 'Wann der Abgleich Pflicht ist',
        text: [
          'Die Regeln stehen im Gebäudemodernisierungsgesetz, das früher Gebäudeenergiegesetz hieß. Wer in einem Gebäude mit mindestens sechs Wohnungen oder anderen selbständigen Nutzungseinheiten eine neue Heizung mit Wasser als Wärmeträger einbaut, muss das Heizungssystem danach hydraulisch abgleichen lassen ([§ 60c](https://www.gesetze-im-internet.de/geg/__60c.html)). Dazu gehören eine raumweise Heizlastberechnung, die Prüfung der Heizflächen im Hinblick auf eine möglichst niedrige Vorlauftemperatur und die Anpassung der Regelung. Das Ergebnis wird schriftlich festgehalten, Mieter können es auf Verlangen einsehen.',
          'Ältere Heizungen in solchen Gebäuden müssen einmal geprüft und optimiert werden ([§ 60b](https://www.gesetze-im-internet.de/geg/__60b.html)). Für Anlagen, die vor dem 1. Oktober 2009 eingebaut wurden, läuft die Frist bis zum 30. September 2027. Jüngere Anlagen sind innerhalb eines Jahres nach ihrem 15. Betriebsjahr an der Reihe.',
        ],
        table: {
          head: ['Situation', 'Pflicht', 'Was zu tun ist'],
          rows: [
            ['Neue Heizung, Gebäude mit mindestens sechs Wohnungen', 'Ja', 'Hydraulischer Abgleich nach dem Einbau (§ 60c)'],
            ['Bestehende Gas- oder Ölheizung, mindestens sechs Wohnungen', 'Ja', 'Einmalige Heizungsprüfung und Optimierung (§ 60b)'],
            ['Neue Wärmepumpe seit 2024, mindestens sechs Wohnungen', 'Ja', 'Betriebsprüfung nach der ersten Heizperiode, dabei wird auch der Abgleich kontrolliert (§ 60a)'],
            ['Einfamilienhaus oder weniger als sechs Wohnungen', 'Nein', 'Keine allgemeine Pflicht, aber sinnvoll'],
          ],
        },
        more: ['Für Einfamilienhäuser und kleinere Mehrfamilienhäuser gibt es keine allgemeine Pflicht. In den Förderprogrammen für den Heizungstausch gehört der Abgleich aber in der Regel zu den Voraussetzungen.'],
      },
      {
        heading: 'Warum er für Wärmepumpen besonders wichtig ist',
        text: [
          'Eine Wärmepumpe arbeitet umso effizienter, je niedriger die Vorlauftemperatur ist. Fehlt der hydraulische Abgleich, muss sie höher heizen, als das Haus eigentlich braucht, und verbraucht mehr Strom. Deshalb sollte er bei jeder Wärmepumpe von Anfang an eingeplant werden.',
          'Ob Ihr Haus für eine Wärmepumpe geeignet ist, können Sie mit einem einfachen Test selbst prüfen. Wie das geht, lesen Sie im Beitrag [Wärmepumpe im Altbau](/ratgeber/waermepumpe-im-altbau).',
        ],
      },
    ],
    faq: [
      { q: 'Muss ich im Einfamilienhaus einen hydraulischen Abgleich machen?', a: 'Eine allgemeine gesetzliche Pflicht gibt es für Einfamilienhäuser nicht. Sinnvoll ist er trotzdem, wenn Räume ungleich warm werden oder eine neue Heizung eingebaut wird, besonders eine Wärmepumpe. In den Förderprogrammen für den Heizungstausch ist er in der Regel Voraussetzung.' },
      { q: 'Reicht es, die Thermostate richtig einzustellen?', a: 'Nein. Der Thermostatkopf regelt nur die Raumtemperatur. Wie viel Wasser durch den Heizkörper fließen kann, legt die Voreinstellung im Ventil darunter fest. Genau diese Werte werden beim Abgleich berechnet und eingestellt.' },
      { q: 'Was ist der Unterschied zwischen Verfahren A und B?', a: 'Bei Verfahren A wird die Heizlast der Räume vereinfacht abgeschätzt. Bei Verfahren B wird sie für jeden Raum berechnet. Verfahren B ist genauer und wird verlangt, wo der Abgleich gesetzlich vorgeschrieben ist.' },
      { q: 'Wovon hängt der Aufwand ab?', a: 'Vor allem von der Zahl der Heizkörper und davon, ob alte Ventile getauscht werden müssen. Nach einem Blick auf Ihre Anlage können wir Ihnen sagen, was zu tun ist, und Ihnen ein Angebot machen.' },
      { q: 'Wie oft muss ein hydraulischer Abgleich gemacht werden?', a: 'In der Regel einmal. Wenn sich am Haus etwas ändert, etwa durch neue Fenster, eine Dämmung oder neue Heizkörper, sollte er angepasst werden. Sonst bleiben die eingestellten Werte gültig.' },
    ],
  },

  'richtig-lueften-und-heizen': {
    title: 'Richtig lüften und heizen im Winter: So vermeiden Sie Schimmel',
    // Search Console (Nov 2026): "richtig lüften und heizen im winter" at position 11
    metaTitle: 'Richtig lüften und heizen im Winter: wie oft, wie warm?',
    description: 'Stoßlüften statt Kippfenster: zwei- bis dreimal täglich fünf Minuten, 20 °C im Wohnzimmer, 17 °C im Schlafzimmer, 40 bis 60 % Luftfeuchte. So beugen Sie Schimmel vor.',
    excerpt: 'Im Winter treffen warme, feuchte Raumluft und kalte Wände aufeinander. Mit ein paar Gewohnheiten beim Lüften und Heizen beugen Sie Schimmel vor und verschwenden keine Energie.',
    alt: 'Beschlagene Fensterscheibe mit Kondenswasser',
    takeaways: [
      'Lüften Sie im Winter zwei- bis dreimal am Tag für etwa fünf Minuten mit weit geöffnetem Fenster statt mit Kippfenster.',
      'Die relative Luftfeuchte sollte zwischen 40 und 60 Prozent liegen. Ein einfaches Hygrometer zeigt Ihnen den Wert.',
      'Im Wohnzimmer reichen laut Umweltbundesamt 20 °C, im Schlafzimmer 17 °C. Wichtig ist, dass kein Raum stark auskühlt.',
    ],
    sections: [
      {
        heading: 'Warum Schimmel im Winter entsteht',
        text: [
          'Beim Duschen, Kochen, Wäschetrocknen und sogar beim Schlafen geben wir Feuchtigkeit an die Raumluft ab. Warme Luft kann viel davon aufnehmen. Trifft sie auf eine kalte Oberfläche, etwa eine Außenwand, eine Fensterlaibung oder eine Ecke hinter dem Schrank, kühlt sie ab und gibt das Wasser wieder ab. Bleibt diese Stelle über Tage feucht, hat Schimmel leichtes Spiel.',
          'Im Winter ist der Unterschied zwischen warmer Raumluft und kalten Wänden am größten. Deshalb tauchen die ersten Flecken meist zwischen November und Februar auf, oft im Schlafzimmer und im Bad.',
        ],
      },
      {
        heading: 'So lüften Sie richtig',
        list: [
          'Lüften Sie jeden Raum zwei- bis dreimal am Tag für etwa fünf Minuten. Bei kaltem Wetter reicht das meist aus. Öffnen Sie dabei das Fenster ganz.',
          'Wenn möglich, öffnen Sie gegenüberliegende Fenster gleichzeitig. Mit Durchzug tauscht sich die Luft noch schneller aus.',
          'Lüften Sie direkt nach dem Duschen, nach dem Kochen und nach dem Aufstehen. Dann ist die Feuchtigkeit am höchsten.',
          'Verzichten Sie auf dauerhaft gekippte Fenster. Sie tauschen kaum Luft aus, kühlen aber die Wand rund ums Fenster aus, und genau dort bildet sich dann Schimmel.',
        ],
        more: ['Ausführliche Hinweise gibt das Umweltbundesamt auf seiner Seite [Wie lüfte ich richtig?](https://www.umweltbundesamt.de/themen/gesundheit/umwelteinfluesse-auf-den-menschen/schimmel/wie-luefte-ich-richtig-tipps-tricks-zur)'],
        image: { src: '/assets/img/blog-lueften-fenster.jpg', alt: 'Weit geöffnetes Fenster mit Blick ins Grüne', caption: 'Kurz und weit öffnen: Stoßlüften tauscht die Luft aus, ohne die Wände auszukühlen.', credit: 'Ravi Sharma / Pexels' },
      },
      {
        heading: 'Richtig heizen: nicht zu kalt, nicht zu warm',
        text: ['Wer Heizkosten sparen will, dreht gern überall herunter. Das ist grundsätzlich richtig, solange die Räume nicht stark auskühlen. Das [Umweltbundesamt](https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/richtig-heizen-spart-geld-schuetzt-die-umwelt) nennt diese Werte als ausreichend:'],
        table: {
          head: ['Raum', 'Temperatur', 'Hinweis'],
          rows: [
            ['Wohnzimmer', '20 °C', 'Mehr ist meist nicht nötig'],
            ['Küche', '18 °C', 'Herd und Geräte wärmen mit'],
            ['Schlafzimmer', '17 °C', 'Tür zu wärmeren Räumen geschlossen halten'],
          ],
        },
        more: [
          'Halten Sie die Türen zu kühleren Räumen geschlossen. Sonst zieht warme, feuchte Luft zum Beispiel ins kühle Schlafzimmer und schlägt sich dort an den Wänden nieder.',
          'Wenn Sie tagsüber unterwegs sind, genügt eine niedrigere Temperatur. Schalten Sie die Heizung aber nicht ganz ab, denn ausgekühlte Wände nehmen Feuchtigkeit besonders leicht auf.',
          'Damit die Heizung überhaupt gleichmäßig warm wird, lohnt sich vor dem Winter ein kurzer Check. Wie das geht, zeigt unsere Checkliste [Heizung winterfit machen](/ratgeber/heizung-winterfit-machen).',
          'Bleiben die Heizkörper trotzdem kalt, finden Sie in unserem Beitrag [Heizung fällt aus](/ratgeber/heizung-faellt-aus-was-tun) sieben Punkte, die Sie selbst prüfen können.',
        ],
        cta: {
          icon: 'thermometer',
          title: 'Räume werden nicht richtig warm?',
          text: 'Dann liegt es selten am Thermostat allein. Oft hilft eine besser eingestellte Heizkurve oder ein [hydraulischer Abgleich](/ratgeber/hydraulischer-abgleich). Schreiben Sie uns kurz, welche Räume betroffen sind, dann sehen wir uns Ihre Heizung an.',
          inquiry: 'Heizung prüfen lassen',
          more: { label: 'Mehr zur Heizung', href: '/heizung' },
        },
      },
      {
        heading: 'Luftfeuchte im Blick behalten',
        text: [
          'Ein Hygrometer zeigt Ihnen, wie feucht die Luft in einem Raum ist. Eine relative Luftfeuchte zwischen 40 und 60 Prozent gilt als gut. Liegt der Wert über Tage deutlich darüber, sollten Sie häufiger lüften.',
          'Typische Feuchtequellen sind Wäsche, die in der Wohnung trocknet, viele Pflanzen und lange Duschen. Wenn Sie Wäsche drinnen trocknen müssen, dann am besten in einem gut gelüfteten Raum bei geschlossener Tür.',
        ],
      },
      {
        heading: 'Möbel, Ecken und Außenwände',
        list: [
          'Stellen Sie Schränke und Betten mit etwa zehn Zentimetern Abstand zur Außenwand auf, damit die Luft dahinter zirkulieren kann.',
          'Stellen Sie keine Möbel direkt vor die Heizkörper.',
          'Schauen Sie im Herbst hinter große Möbel und in Raumecken. Dort zeigen sich erste Flecken oft zuerst.',
        ],
      },
      {
        heading: 'Wenn der Schimmel immer wiederkommt',
        text: [
          'Taucht Schimmel immer wieder an derselben Stelle auf, obwohl Sie richtig lüften und heizen, steckt oft eine andere Ursache dahinter: eine kalte Stelle in der Wand, eine undichte Leitung oder ein Wasserschaden. Dann hilft auch das beste Lüften nicht dauerhaft.',
          'Wer zur Miete wohnt, sollte Schimmel dem Vermieter melden. Weitere Hinweise zum Umgang mit Schimmel finden Sie in den [Fragen und Antworten des Umweltbundesamts](https://www.umweltbundesamt.de/themen/gesundheit/umwelteinfluesse-auf-den-menschen/schimmel/haeufige-fragen-bei-schimmelbefall).',
        ],
        cta: {
          icon: 'droplets',
          title: 'Feuchte Wand oder Wasserfleck?',
          text: 'Wenn die Feuchtigkeit nicht vom Lüften kommt, kann eine undichte Leitung dahinterstecken. Schicken Sie uns ein Foto der Stelle, wir melden uns mit einer Einschätzung. Bei einem akuten Wasserschaden erreichen Sie unseren Notdienst rund um die Uhr.',
          inquiry: 'Anfrage mit Foto stellen',
          more: { label: 'Zum Notdienst', href: '/notdienst' },
        },
      },
    ],
    faq: [
      { q: 'Wie lange sollte ich im Winter lüften?', a: 'Bei kaltem Wetter reichen meist etwa fünf Minuten mit weit geöffnetem Fenster, zwei- bis dreimal am Tag. Die kalte Außenluft ist trocken und nimmt viel Feuchtigkeit auf, wenn sie sich im Raum erwärmt. In der Übergangszeit darf es etwas länger sein.' },
      { q: 'Ist ein gekipptes Fenster schlecht?', a: 'Dauerhaft gekippte Fenster tauschen im Winter wenig Luft aus, kühlen aber die Wand rund um das Fenster stark ab. Dort schlägt sich dann Feuchtigkeit nieder. Besser ist kurzes Stoßlüften mit ganz geöffnetem Fenster.' },
      { q: 'Welche Luftfeuchtigkeit ist in der Wohnung ideal?', a: 'Eine relative Luftfeuchte zwischen 40 und 60 Prozent gilt als gut. Liegt sie über längere Zeit deutlich höher, steigt das Schimmelrisiko. Ein einfaches Hygrometer zeigt Ihnen den Wert in jedem Raum.' },
      { q: 'Soll ich nachts die Heizung ausschalten?', a: 'Eine Absenkung in der Nacht spart Energie, die Räume sollten aber nicht stark auskühlen. Stellen Sie lieber eine niedrigere Temperatur ein, statt die Heizung ganz abzuschalten. Bei Wärmepumpen bringt eine starke Absenkung oft wenig. Fragen Sie uns, was bei Ihrer Anlage sinnvoll ist.' },
      { q: 'Warum bildet sich Schimmel hinter dem Schrank?', a: 'Hinter großen Möbeln an Außenwänden zirkuliert kaum warme Luft. Die Wand bleibt dort kälter, und Feuchtigkeit schlägt sich nieder. Stellen Sie Schränke und Betten deshalb mit etwa zehn Zentimetern Abstand zur Außenwand auf.' },
      { q: 'Was tun, wenn die Fenster morgens beschlagen sind?', a: 'Wischen Sie das Wasser ab und lüften Sie gleich nach dem Aufstehen kurz mit weit geöffnetem Fenster. Beschlagen die Scheiben jeden Morgen stark, ist die Luftfeuchte im Raum zu hoch. Dann sollten Sie häufiger lüften und die Tür zu wärmeren Räumen geschlossen halten.' },
    ],
  },

  'trinkwasserhygiene': {
    title: 'Trinkwasserhygiene: Legionellen, Kalk und Aufbereitung',
    description: 'Legionellen vorbeugen, die richtige Warmwassertemperatur, Pflichten für Vermieter und hartes Mannheimer Wasser: wann Filter und Enthärtung sinnvoll sind.',
    excerpt: 'Ob das Wasser am Hahn so gut ist wie im Wasserwerk, entscheidet sich in der Hausinstallation. Wir erklären, wie Sie Legionellen vorbeugen, was Kalk anrichtet und welche Aufbereitung sich in Mannheim lohnt.',
    alt: 'Klares Trinkwasser läuft aus einem modernen Wasserhahn in ein Glas',
    takeaways: [
      'Legionellen vermehren sich vor allem in lauwarmem Wasser zwischen 25 und 45 °C, das lange in den Leitungen steht.',
      'Warmwasser sollte am Speicher mindestens 60 °C haben, und selten genutzte Zapfstellen sollten regelmäßig gespült werden.',
      'Mannheimer Wasser ist hart. Ein Hauswasserfilter und eine Enthärtungsanlage schützen die Installation vor Partikeln und Kalk.',
    ],
    sections: [
      {
        heading: 'Was Trinkwasserhygiene im Haus bedeutet',
        text: [
          'Bis zum Wasserzähler ist der Versorger für die Qualität des Trinkwassers verantwortlich. Ab dort beginnt die Hausinstallation, und für sie sind Eigentümer und Vermieter zuständig. Wie gut das Wasser am Hahn ist, hängt deshalb vor allem von drei Dingen ab: der Temperatur in den Leitungen, davon, ob das Wasser regelmäßig fließt, und vom Zustand der Installation.',
          'In Mannheim kommt der Kalk dazu. Wir gehen beides der Reihe nach durch und zeigen am Ende, welche Aufbereitung sich für Ihr Haus lohnen kann.',
        ],
      },
      {
        heading: 'Legionellen: wie sie entstehen',
        text: [
          'Legionellen sind Bakterien, die in geringer Zahl natürlich im Wasser vorkommen. Zum Problem werden sie, wenn sie sich in der Trinkwasserinstallation stark vermehren. Gefährlich ist vor allem das Einatmen feiner Wassertröpfchen, zum Beispiel beim Duschen. Dann können sie eine schwere Lungenentzündung auslösen. Beim Trinken ist das Risiko in der Regel gering.',
          'Nach Angaben des [Robert Koch-Instituts](https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Legionellose.html) finden Legionellen zwischen 25 und 45 °C ideale Bedingungen. Oberhalb von 55 °C wird ihr Wachstum gehemmt, oberhalb von 60 °C sterben sie ab. Kritisch sind deshalb alle Stellen, an denen Wasser lauwarm wird oder lange steht: ein zu kühl eingestellter Warmwasserspeicher, schlecht gedämmte Leitungen, selten genutzte Zapfstellen und tote Leitungsstücke.',
        ],
      },
      {
        heading: 'Die richtige Temperatur',
        text: ['Die technischen Regeln, an denen sich Fachbetriebe orientieren, geben für die zentrale Warmwasserbereitung klare Werte vor:'],
        table: {
          head: ['Stelle', 'Temperatur', 'Warum'],
          rows: [
            ['Austritt des Warmwasserspeichers', 'mindestens 60 °C', 'Legionellen sterben ab'],
            ['Rücklauf der Zirkulation', 'mindestens 55 °C', 'Kein lauwarmer Bereich in den Leitungen'],
            ['Kaltwasserleitung', 'möglichst unter 25 °C', 'Kaltes Wasser darf sich nicht erwärmen'],
          ],
        },
        more: [
          'Drehen Sie die Temperatur am Speicher deshalb nicht einfach herunter, um Energie zu sparen. Viele Wärmepumpen haben eine Legionellenschaltung, die den Speicher regelmäßig stärker aufheizt. Ob und wie oft sie laufen sollte, hängt von Ihrer Anlage ab. Sprechen Sie uns an, bevor Sie diese Funktion abschalten.',
          'Kleine Durchlauferhitzer direkt am Waschbecken oder an der Dusche sind weniger kritisch, weil dort kaum Wasser steht.',
        ],
      },
      {
        heading: 'Wasser muss fließen',
        text: ['Stehendes Wasser ist der zweite große Risikofaktor. Mit ein paar Gewohnheiten halten Sie es in Bewegung:'],
        list: [
          'Nutzen Sie selten gebrauchte Zapfstellen, etwa im Gästebad oder im Keller, mindestens alle drei Tage kurz.',
          'Lassen Sie nach dem Urlaub an allen Zapfstellen kaltes und warmes Wasser laufen, bis es wieder die gewohnte Temperatur hat. Halten Sie den Duschkopf dabei so, dass Sie den Dampf nicht einatmen, und lüften Sie das Bad.',
          'Leitungen, die nicht mehr gebraucht werden, zum Beispiel zu einer abgebauten Spüle, sollten direkt an der Abzweigung abgetrennt werden. Sonst steht das Wasser darin dauerhaft.',
          'Reinigen und entkalken Sie Duschköpfe und Strahlregler regelmäßig.',
        ],
        image: { src: '/assets/img/blog-trinkwasser-dusche.jpg', alt: 'Wasser strömt aus einem Duschkopf in einem hellen Bad', caption: 'Beim Duschen entstehen feine Tröpfchen. Deshalb kommt es auf die richtige Warmwassertemperatur an.', credit: 'Kaboompics / Pexels' },
      },
      {
        heading: 'Pflichten für Vermieter und Eigentümergemeinschaften',
        text: ['Für Mehrfamilienhäuser schreibt die [Trinkwasserverordnung](https://www.gesetze-im-internet.de/trinkwv_2023/__31.html) feste Untersuchungen vor. Das Warmwasser muss auf Legionellen untersucht werden, wenn alle drei Bedingungen zutreffen:'],
        list: [
          'Es gibt einen Warmwasserspeicher oder zentralen Durchlauferhitzer mit mehr als 400 Litern Inhalt oder mindestens eine Leitung zwischen Erwärmer und Zapfstelle mit mehr als 3 Litern Inhalt.',
          'Im Gebäude gibt es Duschen oder andere Stellen, an denen Wasser vernebelt wird.',
          'Es handelt sich nicht um ein Ein- oder Zweifamilienhaus.',
        ],
        more: [
          'Wird das Wasser im Rahmen einer gewerblichen Tätigkeit abgegeben, wozu nach gängiger Auslegung auch die Vermietung von Wohnungen zählt, ist die Untersuchung mindestens alle drei Jahre fällig. Die Proben nimmt eine zugelassene Untersuchungsstelle.',
          'Werden 100 Legionellen pro 100 Milliliter erreicht, ist der technische Maßnahmenwert erreicht. Dann muss der Betreiber das Gesundheitsamt informieren, die Ursache untersuchen lassen und die nötigen Maßnahmen ergreifen ([§ 51 Trinkwasserverordnung](https://www.gesetze-im-internet.de/trinkwv_2023/__51.html)). Für Ein- und Zweifamilienhäuser gibt es keine Untersuchungspflicht. Die Regeln zu Temperatur und Wasserwechsel gelten dort aus gesundheitlicher Sicht aber genauso.',
        ],
        cta: {
          icon: 'glass',
          title: 'Auffälliger Befund oder einfach unsicher?',
          text: 'Wir prüfen Ihre Trinkwasserinstallation: Temperaturen, Zirkulation, Speicher und Leitungen. Danach wissen Sie, was geändert werden sollte. Schicken Sie uns gern den Laborbefund oder ein Foto von Speicher und Heizung mit.',
          inquiry: 'Prüfung anfragen',
          more: { label: 'Mehr zu Trinkwasser', href: '/sanitaer-bad#trinkwasser' },
        },
      },
      {
        heading: 'Hartes Wasser: was Kalk im Haus anrichtet',
        text: [
          'Das Mannheimer Trinkwasser hat nach [Angaben der MVV](https://www.mvv.de/fileadmin/user_upload_pk_gewk/pdf/Wasser/Bekanntmachung-trinkwasser_01.pdf) eine Gesamthärte von rund 20 °dH und liegt damit im Härtebereich „hart“. Gesundheitlich ist das unbedenklich. Für die Hausinstallation heißt es aber, dass sich überall dort Kalk ablagert, wo Wasser erwärmt wird: im Warmwasserspeicher, an Heizstäben, in Durchlauferhitzern und an Duschköpfen.',
          'Verkalkte Speicher und Heizstäbe brauchen mehr Energie, Armaturen werden schwergängig, Geräte verschleißen schneller. Ablagerungen in Speichern und Armaturen erschweren außerdem die Reinigung. Mehr dazu lesen Sie in unserem Beitrag [Hartes Wasser in Mannheim](/ratgeber/hartes-wasser-mannheim-kalk).',
        ],
      },
      {
        heading: 'Trinkwasseraufbereitung: Filter und Enthärtung',
        text: [
          'Ein Hauswasserfilter sitzt direkt hinter dem Wasserzähler. Er hält Sand, Rostpartikel und andere Schwebstoffe zurück, bevor sie in Leitungen, Armaturen und Geräte gelangen. Bei Leitungen aus Metall sehen die Normen einen solchen Filter vor, bei Kunststoffleitungen ist er empfehlenswert. Wichtig ist die Pflege: Ein Rückspülfilter sollte mindestens alle sechs Monate rückgespült werden, bei einem Filter mit Filterkerze wird die Kerze spätestens nach sechs Monaten getauscht. Sonst wird der Filter selbst zum Hygieneproblem.',
          'Eine Enthärtungsanlage wird hinter dem Filter eingebaut. Sie tauscht Calcium und Magnesium gegen Natrium aus und stellt das Wasser auf eine mittlere Härte ein. So schützt sie Warmwasserspeicher, Leitungen und alle angeschlossenen Geräte vor Kalk. Sie braucht Regeneriersalz und eine regelmäßige Wartung nach Herstellerangabe.',
          'Welche Kombination zu Ihrem Haus passt, hängt von der Wasserhärte, dem Rohrmaterial, der Größe des Haushalts und dem Platz im Hausanschlussraum ab. Das klären wir bei einem Termin vor Ort.',
        ],
        image: { src: '/assets/img/blog-trinkwasser-filter.jpg', alt: 'Installateur arbeitet an Wasserleitungen im Hausanschlussraum', caption: 'Filter und Enthärtung sitzen direkt hinter dem Wasserzähler im Hausanschlussraum.', credit: 'Anıl Karakaya / Pexels' },
        cta: {
          icon: 'filter',
          title: 'Filter oder Enthärtungsanlage für Ihr Haus?',
          text: 'Wir beraten Sie zu Hauswasserfiltern und Enthärtungsanlagen, bauen sie ein und warten sie. Schicken Sie uns ein Foto von Ihrem Hausanschluss mit Wasserzähler, dann können wir Ihnen schon eine erste Einschätzung geben.',
          inquiry: 'Beratung anfragen',
          more: { label: 'Mehr zur Wasseraufbereitung', href: '/sanitaer-bad#wasseraufbereitung' },
        },
      },
    ],
    faq: [
      { q: 'Wie heiß muss das Warmwasser sein, um Legionellen zu vermeiden?', a: 'Bei einer zentralen Warmwasserbereitung sollte das Wasser am Speicheraustritt mindestens 60 °C haben und im Rücklauf der Zirkulation nicht unter 55 °C fallen. Kaltes Wasser sollte möglichst unter 25 °C bleiben, damit sich dort keine Keime vermehren.' },
      { q: 'Muss ich mein Einfamilienhaus auf Legionellen untersuchen lassen?', a: 'Nein, für Ein- und Zweifamilienhäuser gibt es keine Untersuchungspflicht. Achten Sie trotzdem auf eine ausreichende Warmwassertemperatur und darauf, dass das Wasser in selten genutzten Leitungen regelmäßig ausgetauscht wird.' },
      { q: 'Wie oft muss ein Vermieter auf Legionellen untersuchen lassen?', a: 'Wenn die Voraussetzungen der Trinkwasserverordnung erfüllt sind, also unter anderem eine größere Warmwasseranlage und Duschen vorhanden sind, mindestens alle drei Jahre. Die Proben nimmt eine zugelassene Untersuchungsstelle.' },
      { q: 'Was sollte ich nach dem Urlaub tun?', a: 'Lassen Sie an allen Zapfstellen kaltes und warmes Wasser laufen, bis es wieder die gewohnte Temperatur hat. An der Dusche halten Sie den Duschkopf so, dass Sie den Dampf nicht einatmen, und lüften danach das Bad.' },
      { q: 'Brauche ich in Mannheim eine Enthärtungsanlage?', a: 'Vorgeschrieben ist sie nicht. Bei hartem Wasser wie in Mannheim schützt sie aber Warmwasserspeicher, Leitungen und Geräte vor Kalk. Sinnvoll ist sie vor allem bei neuen Leitungen, einer neuen Heizung mit Warmwasserspeicher oder einem frisch sanierten Bad.' },
      { q: 'Kann ich Legionellen am Geschmack oder Geruch erkennen?', a: 'Nein. Legionellen verändern weder Aussehen noch Geschmack oder Geruch des Wassers. Ob sie in Ihrer Installation vorkommen, zeigt nur eine Laboruntersuchung durch eine zugelassene Untersuchungsstelle.' },
    ],
  },

  'heizung-winterfit-machen': {
    title: 'Heizung winterfit machen: Die Checkliste',
    description: 'Heizung winterfit machen in 8 Schritten: entlüften, Druck prüfen, Thermostate testen. Die Checkliste vom Mannheimer Meisterbetrieb mit Spartipps.',
    excerpt: 'Bevor es richtig kalt wird, lohnt sich ein kurzer Check der Heizung. Vieles prüfen Sie in einer halben Stunde selbst. Unsere Checkliste zeigt, worauf es ankommt und wann Sie besser uns anrufen.',
    alt: 'Hand stellt das Thermostat an einem Heizkörper ein',
    takeaways: [
      'Testen Sie die Heizung an einem milden Herbsttag: alle Thermostate auf, eine Stunde laufen lassen, dann durch alle Räume gehen.',
      'Erst entlüften, dann den Druck prüfen. In vielen Einfamilienhäusern liegt er zwischen 1,5 und 2 bar, maßgeblich ist der Wert des Herstellers.',
      'Arbeiten am Brenner, an Gasleitungen oder am Kältekreis einer Wärmepumpe gehören in Fachhände.',
    ],
    sections: [
      {
        heading: 'Warum sich der Heizungscheck im Herbst lohnt',
        text: [
          'Über den Sommer steht die Heizung still oder macht nur Warmwasser. In dieser Zeit setzen sich Ventile fest, Luft sammelt sich in den Leitungen, und der Druck sinkt langsam ab. Das merken Sie oft erst am ersten kalten Abend, wenn ein Heizkörper kalt bleibt.',
          'Mit einem kurzen Check im Oktober oder November finden Sie solche Kleinigkeiten, bevor sie lästig werden. Für die meisten Punkte brauchen Sie kein Werkzeug außer einem Entlüftungsschlüssel und einem Tuch.',
        ],
      },
      {
        heading: 'Heizung winterfit machen: die Checkliste in 8 Schritten',
        list: [
          'Testen Sie die Heizung an einem milden Tag. Drehen Sie alle Thermostate auf, lassen Sie die Heizung etwa eine Stunde laufen und gehen Sie dann durch alle Räume. So sehen Sie sofort, welcher Heizkörper nicht richtig warm wird.',
          'Drehen Sie jeden Thermostatkopf einmal ganz auf und wieder zu. Nach dem Sommer klemmt der Ventilstift darunter manchmal, und der Heizkörper bleibt trotz aufgedrehtem Thermostat kalt.',
          'Entlüften Sie Heizkörper, die gluckern oder oben kalt bleiben. Schalten Sie die Heizung dafür etwa eine halbe Stunde vorher aus, damit sich die Luft oben sammelt. Öffnen Sie dann mit dem Entlüftungsschlüssel das kleine Ventil oben an der Seite, halten Sie ein Tuch darunter und schließen Sie es, sobald Wasser statt Luft austritt. Vorsicht, das Wasser kann heiß sein.',
          'Prüfen Sie erst danach den Anlagendruck am Manometer. In vielen Einfamilienhäusern liegt er im Betrieb zwischen 1,5 und 2 bar, maßgeblich ist aber der Wert, den Hersteller oder Installateur vorgeben. Liegt er deutlich darunter, fehlt Wasser im System. Behalten Sie den Druck auch in den Tagen danach im Blick.',
          'Machen Sie die Heizkörper frei und wischen Sie den Staub zwischen den Lamellen ab. Lange Vorhänge, Sofas oder Wäscheständer direkt davor halten die Wärme zurück.',
          'Schauen Sie aufs Display der Heizung. Steht dort eine Störungs- oder Wartungsmeldung, notieren Sie den Code. Damit können wir am Telefon oft schon einschätzen, worum es geht.',
          'Prüfen Sie die Zeitprogramme. Nach der Zeitumstellung Ende Oktober stimmt die Uhr der Heizung nicht immer. Passt die Nachtabsenkung noch zu Ihrem Alltag, und ist die Sommerabschaltung aufgehoben?',
          'Kontrollieren Sie bei einer Wärmepumpe das Außengerät, und werfen Sie einen Blick unter Heizung, Speicher und Ventile. Laub darf die Luftansaugung nicht verdecken, und feuchte Stellen oder Tropfen deuten auf eine Undichtigkeit hin.',
        ],
        image: { src: '/assets/img/blog-heizungscheck-heizkoerper.jpg', alt: 'Weißer Heizkörper mit Thermostatkopf an einer hellen Wand', caption: 'Nach dem Sommer klemmt der Ventilstift unter dem Thermostatkopf manchmal. Einmal ganz auf- und zudrehen hilft oft.', credit: 'Patrycja Grobelny / Pexels' },
      },
      {
        heading: 'Heizung Wasser nachfüllen: so geht es richtig',
        text: [
          'Fehlt Druck, wird Wasser über den Füll- und Entleerhahn nachgefüllt, meist mit einem Schlauch vom Wasserhahn. Füllen Sie den Schlauch vorher mit Wasser, damit keine Luft ins System gelangt, und füllen Sie nur so lange nach, bis der Sollwert erreicht ist.',
          'Viele neuere Heizungen brauchen aufbereitetes Heizungswasser, weil Kalk und Sauerstoff dem Wärmetauscher schaden. Bei hartem Wasser wie in Mannheim ist das besonders wichtig. Mehr dazu lesen Sie in unserem Beitrag [Hartes Wasser in Mannheim](/ratgeber/hartes-wasser-mannheim-kalk). Wenn Sie unsicher sind, lassen Sie das Nachfüllen bei der Wartung erledigen.',
          'Müssen Sie häufig nachfüllen, zum Beispiel mehrmals im Jahr, verliert die Anlage irgendwo Wasser oder das Ausdehnungsgefäß arbeitet nicht mehr richtig. Das sollte sich eine Fachkraft ansehen.',
        ],
      },
      {
        heading: 'Einstellungen, die Heizkosten sparen',
        text: [
          'Eine Heizung arbeitet am sparsamsten, wenn sie das Wasser nur so warm macht wie nötig. Ob die Heizkurve passt, merken Sie daran, ob alle Räume mit aufgedrehtem Thermostat angenehm warm werden, ohne dass die Heizung ständig auf Hochtouren läuft.',
          'Werden einzelne Räume nie richtig warm, während andere überheizen, steckt oft ein fehlender [hydraulischer Abgleich](/ratgeber/hydraulischer-abgleich) dahinter. Dann nützt es wenig, die Heizkurve einfach höher zu stellen.',
          'Bei Wärmepumpen und Fußbodenheizungen sind gleichmäßige Temperaturen oft sparsamer als eine starke Nachtabsenkung. Welche Raumtemperaturen genügen und wie Sie dabei Schimmel vermeiden, lesen Sie in unserem Beitrag [Richtig lüften und heizen](/ratgeber/richtig-lueften-und-heizen).',
          'Beim Warmwasser sollten Sie dagegen nicht zu viel sparen. Bei einer zentralen Warmwasserbereitung sollte das Wasser am Speicher mindestens 60 °C erreichen, damit sich keine Legionellen vermehren. Mehr dazu in unserem Beitrag [Trinkwasserhygiene](/ratgeber/trinkwasserhygiene).',
        ],
      },
      {
        heading: 'Was in Fachhände gehört',
        text: ['Einige Arbeiten sollten Sie nicht selbst übernehmen, auch wenn es verlockend ist:'],
        list: [
          'alles am Brenner, an der Gasleitung und an der Abgasführung',
          'der Kältekreis einer Wärmepumpe',
          'ein tropfendes Sicherheitsventil oder ein Druck, der immer wieder abfällt',
          'Störungen, die nach einem Neustart sofort wiederkommen',
        ],
        more: [
          'Bei Gasgeruch gilt: keine Lichtschalter und keine Klingel betätigen, Fenster öffnen, das Haus verlassen und von draußen den Störungsdienst Ihres Gasnetzbetreibers anrufen.',
          'Der Check ersetzt keine Wartung, er zeigt Ihnen nur, ob alles normal läuft. Fällt die Heizung trotz allem aus, hilft Ihnen unser Beitrag [Heizung fällt aus](/ratgeber/heizung-faellt-aus-was-tun) weiter.',
        ],
        cta: {
          icon: 'wrench',
          title: 'Heizung läuft nicht rund?',
          text: 'Wir warten Gas- und Ölheizungen in Mannheim und Umgebung und kümmern uns um Störungen. Nennen Sie uns kurz den Fehlercode oder schicken Sie ein Foto vom Display, dann melden wir uns mit einer Einschätzung.',
          inquiry: 'Termin anfragen',
          more: { label: 'Zum Notdienst', href: '/notdienst' },
        },
      },
    ],
    faq: [
      { q: 'Wann sollte ich die Heizung winterfit machen?', a: 'Am besten im September oder Oktober, bevor es dauerhaft kalt wird. Dann bleibt Zeit, kleine Probleme in Ruhe zu beheben, und Fachbetriebe haben eher freie Termine als mitten im Winter.' },
      { q: 'Wie oft sollte ich Heizkörper entlüften?', a: 'In der Regel einmal zu Beginn der Heizperiode und immer dann, wenn ein Heizkörper gluckert oder oben kalt bleibt. Müssen Sie sehr häufig entlüften, gelangt laufend Luft ins System. Dann sollte eine Fachkraft nach der Ursache suchen.' },
      { q: 'Muss die Heizung zum Entlüften ausgeschaltet sein?', a: 'Am besten schalten Sie die Heizung etwa eine halbe Stunde vorher aus. Dann sammelt sich die Luft oben im Heizkörper, und es tritt weniger heißes Wasser aus. Danach schalten Sie die Heizung wieder ein und prüfen den Druck.' },
      { q: 'Welcher Druck ist bei der Heizung normal?', a: 'Bei vielen Einfamilienhäusern liegt der Betriebsdruck zwischen 1,5 und 2 bar. Der richtige Wert hängt aber von der Anlage und der Gebäudehöhe ab und ist oft am Manometer markiert oder in den Unterlagen vermerkt. Fällt der Druck immer wieder ab, sollte die Anlage geprüft werden.' },
      { q: 'Was tun, wenn ein Heizkörper trotz Entlüften kalt bleibt?', a: 'Prüfen Sie zuerst, ob der Ventilstift unter dem Thermostatkopf klemmt. Bleibt der Heizkörper trotzdem kalt, kann ein fehlender hydraulischer Abgleich, eine falsch eingestellte Pumpe oder ein defektes Ventil dahinterstecken. Das finden wir bei einem Termin vor Ort heraus.' },
      { q: 'Ersetzt der Heizungscheck die Wartung?', a: 'Nein. Der Check zeigt Ihnen, ob alles normal läuft. Bei der Wartung werden Brenner, Wärmetauscher und Sicherheitseinrichtungen gereinigt und geprüft und die Verbrennungswerte eingestellt. Das sollte eine Fachkraft übernehmen.' },
    ],
  },
  'f-gase-verordnung-2027': {
    title: 'F-Gase-Verordnung 2027: Wärmepumpe & Klima',
    description: 'Ab 2027 gelten strengere Regeln für Kältemittel in Wärmepumpen und Klimaanlagen. Was neu ist, was erlaubt bleibt und was das für Mannheim heißt.',
    excerpt: 'Zum 1. Januar 2027 wird die EU-F-Gase-Verordnung wieder strenger. Viele neue Wärmepumpen kommen dann nur noch mit klimafreundlichen Kältemitteln wie Propan in den Handel. Ihre vorhandene Anlage betrifft das nicht. Wir erklären, was sich ändert und worauf Sie in Mannheim achten sollten.',
    alt: 'Außengerät einer modernen Wärmepumpe im Garten vor einem Wohnhaus',
    takeaways: [
      'Neue Monoblock-Wärmepumpen bis 50 kW und neue Split-Wärmepumpen (Luft/Wasser) bis 12 kW dürfen ab 2027 nur noch Kältemittel mit einem GWP unter 150 enthalten. Meist ist das Propan (R290).',
      'Ihre vorhandene Wärmepumpe oder Klimaanlage darf weiterlaufen und wie gewohnt gewartet und repariert werden, auch mit R32 oder R410A.',
      'Für neue Split-Klimaanlagen bis 12 kW gilt die Grenze erst ab 2029. Geräte mit R32 bekommen Sie also noch bis Ende 2028.',
    ],
    sections: [
      {
        heading: 'Was regelt die F-Gase-Verordnung?',
        text: [
          'Die [Verordnung (EU) 2024/573](https://eur-lex.europa.eu/eli/reg/2024/573/oj) regelt fluorierte Treibhausgase, kurz F-Gase. Diese Gase stecken als Kältemittel in fast jeder Klimaanlage und in vielen Wärmepumpen. Die Verordnung gilt seit dem 11. März 2024 direkt in allen EU-Staaten, Deutschland muss dafür kein eigenes Gesetz erlassen. Sie ersetzt die Vorgängerregelung von 2014 und ist deutlich strenger.',
          'Wie klimaschädlich ein Kältemittel ist, zeigt der GWP-Wert (Global Warming Potential, auf Deutsch Treibhauspotenzial). Er gibt an, wie stark ein Kilogramm des Gases zur Erderwärmung beiträgt, verglichen mit einem Kilogramm CO₂. Diese drei Kältemittel begegnen uns in der Praxis am häufigsten:',
        ],
        list: [
          'R410A hat einen GWP von 2.088 und steckt in vielen älteren Klimaanlagen und Wärmepumpen.',
          'R32 hat einen GWP von 675 und ist heute Standard in Split-Klimaanlagen und vielen Split-Wärmepumpen.',
          'R290, also Propan, hat einen GWP von 3. Es ist ein natürliches Kältemittel und steckt schon in den meisten neuen Monoblock-Wärmepumpen.',
        ],
        more: ['Die Verordnung setzt an zwei Stellen an: Sie verbietet Schritt für Schritt den Verkauf neuer Geräte mit klimaschädlichen Kältemitteln und begrenzt, wie viel F-Gas überhaupt noch auf den Markt kommen darf.'],
      },
      {
        heading: 'Was ändert sich am 1. Januar 2027?',
        text: ['Ab diesem Tag dürfen die folgenden Geräte nur noch neu auf den Markt kommen, wenn ihr Kältemittel unter der jeweiligen GWP-Grenze liegt:'],
        table: {
          head: ['Gerät', 'Grenze ab 1. Januar 2027', 'Was das bedeutet'],
          rows: [
            ['Monoblock-Wärmepumpen und andere kompakte Klimageräte bis 50 kW, auch mobile Geräte für die Steckdose', 'GWP unter 150', 'Kein R32 mehr, meist kommt Propan zum Einsatz'],
            ['Split-Wärmepumpen (Luft/Wasser) bis 12 kW', 'GWP unter 150', 'Neue Split-Wärmepumpen mit R32 für das Einfamilienhaus gibt es nicht mehr'],
            ['Kaltwassersätze bis 12 kW', 'GWP unter 150', 'Betrifft vor allem Gewerbe'],
            ['Kaltwassersätze über 12 kW', 'GWP unter 750', 'R32 ist hier weiter möglich'],
          ],
        },
        more: [
          'Für kompakte Geräte und Split-Wärmepumpen gibt es eine Ausnahme, wenn ein Kältemittel mit niedrigem GWP die Sicherheitsvorgaben am Aufstellort nicht erfüllen kann. Bei kompakten Geräten gilt dann eine Grenze von 750. Die Ausnahme muss im Einzelfall begründet werden. Für den normalen Einbau im Einfamilienhaus spielt sie kaum eine Rolle.',
          'Wer ab 2027 eine neue Wärmepumpe für sein Einfamilienhaus kauft, bekommt also fast immer ein Gerät mit Propan oder einem anderen Kältemittel mit sehr niedrigem GWP. Bei Monoblock-Geräten ist das heute schon üblich. Am meisten ändert sich bei Split-Wärmepumpen, bei denen Kältemittelleitungen ins Haus führen. Viele davon arbeiten bisher mit R32.',
        ],
        image: { src: '/assets/img/blog-f-gase-monoblock.jpg', alt: 'Monoblock-Wärmepumpe auf dem Rasen vor einem modernen Gebäude', caption: 'Monoblock-Wärmepumpe: Ab 2027 kommen solche Geräte meist mit Propan.', credit: 'alpha innotec / Pexels' },
      },
      {
        heading: 'Was 2027 nicht verboten wird',
        text: ['Verboten wird das Inverkehrbringen, also der erste Verkauf neuer Geräte in der EU. Der Betrieb vorhandener Anlagen bleibt erlaubt. Für Sie bedeutet das:'],
        list: [
          'Ihre Anlage darf weiterlaufen. Niemand muss 2027 eine funktionierende Klimaanlage oder Wärmepumpe austauschen.',
          'Wartung und Reparatur bleiben erlaubt. Seit dem 1. Januar 2026 darf bei der Wartung von Klimaanlagen und Wärmepumpen zwar kein frisches Kältemittel mit einem GWP ab 2.500 mehr eingefüllt werden. R410A (2.088) und R32 (675) liegen aber darunter und dürfen weiter nachgefüllt werden. Auch Ersatzteile sind erlaubt, solange die Reparatur die Leistung oder die Kältemittelmenge der Anlage nicht erhöht.',
          'Split-Klimaanlagen mit R32 bekommen Sie weiterhin. Für Split-Klimaanlagen (Luft/Luft) bis 12 kW, also die typische Klimaanlage für Schlafzimmer, Büro oder Dachgeschoss, gilt die Grenze von 150 erst ab dem 1. Januar 2029. Wer 2027 oder 2028 eine Klimaanlage nachrüstet, kann also noch ein Gerät mit R32 wählen.',
        ],
        more: ['Geräte, die schon vor dem Stichtag in der EU auf den Markt gekommen sind, dürfen nach gängiger Auslegung auch danach noch verkauft und eingebaut werden. Lagerware ist also erlaubt.'],
        image: { src: '/assets/img/blog-f-gase-split-innengeraet.jpg', alt: 'Innengerät einer Split-Klimaanlage an der Wand', caption: 'Innengerät einer Split-Klimaanlage: Geräte mit R32 gibt es noch bis Ende 2028.', credit: 'NEOSiAM 18+ / Pexels' },
        cta: {
          icon: 'wrench',
          title: 'Ihre Anlage läuft mit R32 oder R410A?',
          text: 'Dann darf sie weiterlaufen. Damit das lange so bleibt, sollte sie regelmäßig gewartet werden. Wir warten Klimaanlagen und Wärmepumpen in Mannheim und Umgebung. Schicken Sie uns am besten ein Foto vom Typenschild mit.',
          inquiry: 'Wartung anfragen',
          more: { label: 'Mehr zu Klimaanlagen', href: '/klima' },
        },
      },
      {
        heading: 'Der Fahrplan bis 2035',
        text: ['Auf 2027 folgen weitere Stufen. Für Klimaanlagen und Wärmepumpen sieht der Zeitplan so aus:'],
        list: [
          '**Seit 2025:** Keine neuen Klimaanlagen mit nur einem Innengerät (Mono-Split), wenn sie weniger als 3 kg eines Kältemittels mit GWP ab 750 enthalten, zum Beispiel R410A.',
          '**Seit 2026:** Bei der Wartung von Klimaanlagen und Wärmepumpen darf kein frisches Kältemittel mit GWP ab 2.500 mehr eingefüllt werden.',
          '**2027:** Grenze von 150 für Monoblock-Geräte bis 50 kW und Split-Wärmepumpen (Luft/Wasser) bis 12 kW.',
          '**2029:** Grenze von 150 für Split-Klimaanlagen (Luft/Luft) bis 12 kW und Grenze von 750 für Split-Anlagen über 12 kW.',
          '**2030:** Grenze von 150 auch für kompakte Anlagen über 50 kW.',
          '**2032:** Mobile Klimageräte sowie Monoblock-Klimaanlagen und Monoblock-Wärmepumpen bis 12 kW nur noch ganz ohne F-Gase. Bei der Wartung ist dann auch aufbereitetes Kältemittel mit GWP ab 2.500 nicht mehr erlaubt.',
          '**2033:** Grenze von 150 für Split-Anlagen über 12 kW.',
          '**2035:** Neue Split-Klimaanlagen und Split-Wärmepumpen bis 12 kW nur noch ganz ohne F-Gase.',
        ],
        more: ['Bis 2030 überprüft die EU-Kommission, wie die Verbote wirken, und kann Änderungen vorschlagen. Einzelne Termine nach 2030 können sich also noch verschieben. Dass klimaschädliche Kältemittel nach und nach verschwinden, steht aber fest.'],
      },
      {
        heading: 'Warum Kältemittel ab 2027 knapper werden',
        text: [
          'Neben den Verboten legt die Verordnung fest, wie viel teilfluorierte Kältemittel (HFKW) insgesamt in der EU verkauft werden dürfen. In den Jahren 2025 und 2026 sind das rund 42,9 Millionen Tonnen CO₂-Äquivalent. Von 2027 bis 2029 sind es nur noch rund 21,7 Millionen Tonnen, also fast die Hälfte weniger. Bis 2050 sinkt die Menge auf null.',
          'Wenn Sie eine Anlage mit R32 oder R410A betreiben, dürfen Sie diese Kältemittel weiter nachfüllen lassen. Sie werden aber knapper, und die Branchenverbände rechnen mit steigenden Preisen. Eine dichte und regelmäßig gewartete Anlage, die kein Kältemittel verliert, spart deshalb ab 2027 bares Geld.',
        ],
        image: { src: '/assets/img/blog-f-gase-kaeltemittel.jpg', alt: 'Fachkraft befüllt eine Anlage mit Kältemittel aus einer Kältemittelflasche', caption: 'Kältemittel wird knapper und damit teurer.', credit: 'Bulat843 / Pexels' },
      },
      {
        heading: 'Dichtheitsprüfung: Betrifft das Ihre Anlage?',
        text: ['Eine regelmäßige Dichtheitsprüfung ist Pflicht, sobald eine Anlage Kältemittel im Umfang von mindestens 5 Tonnen CO₂-Äquivalent enthält. Bei hermetisch geschlossenen Geräten mit entsprechender Kennzeichnung liegt die Schwelle bei 10 Tonnen. Ab 5 Tonnen muss alle 12 Monate geprüft werden, mit einem fest eingebauten System zur Lecksuche alle 24 Monate. Ob Ihre Anlage betroffen ist, können Sie selbst ausrechnen. Multiplizieren Sie dazu die Füllmenge in Kilogramm vom Typenschild mit dem GWP-Wert des Kältemittels.'],
        list: [
          'Bei R32 liegt die Grenze bei rund 7,4 kg Füllmenge. Eine normale Split-Klimaanlage im Wohnhaus enthält deutlich weniger und muss deshalb nicht geprüft werden.',
          'Bei R410A ist die Grenze schon bei rund 2,4 kg erreicht. Ältere Anlagen mit mehreren Innengeräten (Multi-Split) können darüber liegen.',
        ],
        more: ['Wenn Sie unsicher sind, schauen Sie auf das Typenschild am Außengerät oder in die [Erläuterungen des Umweltbundesamts zu Dichtheitskontrollen](https://www.umweltbundesamt.de/themen/klima-energie/fluorierte-treibhausgase-fckw/rechtliche-regelungen/haeufig-gestellte-fragen-zur-f-gas-verordnung/abschnitt-2-dichtheitskontrollen). Wir empfehlen die regelmäßige Wartung auch dann, wenn sie nicht vorgeschrieben ist. Mit sauberen Filtern und einem dichten Kältekreis bleiben Leistung und Stromverbrauch so, wie sie sein sollen.'],
        image: { src: '/assets/img/blog-f-gase-dichtheit.jpg', alt: 'Monteur prüft den Kältekreis mit einer Manometer-Messbrücke', caption: 'Prüfung des Kältekreises mit der Manometer-Messbrücke.', credit: 'José Andrés Pacheco Cortes / Pexels' },
      },
      {
        heading: 'Was das für Hausbesitzer in Mannheim bedeutet',
        text: [
          'Viele Mannheimer Haushalte beschäftigen sich gerade ohnehin mit ihrer Heizung. Der [kommunale Wärmeplan](https://www.mannheim.de/de/service-bieten/mannheim-auf-klimakurs/waermeplanung), den der Gemeinderat im März 2024 beschlossen hat, setzt auf Fernwärme und Wärmepumpen. Der Energieversorger MVV will das Gasnetz bis 2035 stilllegen. Einen festen Termin dafür hat der Gemeinderat allerdings [nicht beschlossen](https://www.mannheim.de/de/nachrichten/gemeinderat-kein-fester-termin-fuer-gasausstieg). Wo keine Fernwärme anliegt, wird es für viele Ein- und Zweifamilienhäuser auf eine Wärmepumpe hinauslaufen. Mit welchem Kältemittel sie arbeitet, bestimmen die neuen Regeln ab 2027.',
          'Für ältere Häuser hat das einen Vorteil. Wärmepumpen mit Propan schaffen höhere Vorlauftemperaturen als viele ältere Geräte mit R32. Das hilft in Häusern mit klassischen Heizkörpern. Wie Sie selbst testen können, ob Ihr Haus für eine Wärmepumpe geeignet ist, lesen Sie in unserem Beitrag [Wärmepumpe im Altbau](/ratgeber/waermepumpe-im-altbau).',
          'Auch Klimaanlagen werden in der Rhein-Neckar-Region mit ihren heißen Sommern immer öfter nachgerüstet. Für sie ändert sich 2027 wenig, denn Split-Geräte mit R32 bleiben bis Ende 2028 erlaubt. Worauf Sie beim Nachrüsten achten sollten, lesen Sie in unserem Beitrag [Klimaanlage nachrüsten](/ratgeber/klimaanlage-nachruesten-split-anlage).',
        ],
        image: { src: '/assets/img/blog-f-gase-aufstellort.jpg', alt: 'Wärmepumpe neben dem Hauseingang zwischen Sträuchern', caption: 'Wo keine Fernwärme anliegt, ist die Wärmepumpe für viele Häuser in Mannheim die naheliegende Lösung.', credit: 'alpha innotec / Pexels' },
      },
      {
        heading: 'Jetzt kaufen oder warten?',
        text: ['Das hängt davon ab, was Sie vorhaben.'],
        list: [
          'Sie planen eine neue Wärmepumpe. Kaufen Sie kein Split-Gerät mit R32, nur um dem Stichtag zuvorzukommen. Mit einem Kältemittel unter GWP 150 sind Sie auch bei späteren Wartungen auf der sicheren Seite, wenn die alten Kältemittel knapper werden. Denken Sie außerdem an die Förderung. Die [KfW-Heizungsförderung (Programm 458)](https://www.kfw.de/inlandsfoerderung/Privatpersonen/Bestehende-Immobilie/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Privatpersonen-Wohngeb%C3%A4ude-(458)/) hat ihre Bedingungen im Juli 2026 geändert, und einzelne Bausteine werden ab dem 1. Februar 2027 schrittweise weniger. Wenn Sie ohnehin planen, fangen Sie deshalb lieber früh an. Den Antrag müssen Sie stellen, bevor die Arbeiten beginnen.',
          'Sie möchten eine Klimaanlage nachrüsten. Ein Split-Gerät mit R32 ist auch 2027 und 2028 eine gute Wahl. Fragen Sie trotzdem nach Geräten mit natürlichem Kältemittel, denn davon kommen immer mehr auf den Markt.',
          'Sie haben schon eine Anlage. Lassen Sie sie weiterlaufen und regelmäßig warten. Ist eine Anlage mit R410A 15 Jahre oder älter, planen Sie den Austausch besser in Ruhe als erst beim nächsten Ausfall. Reparaturen werden teurer, je knapper das Kältemittel wird.',
        ],
        cta: {
          icon: 'thermometer',
          title: 'Neue Wärmepumpe oder Klimaanlage geplant?',
          text: 'Wir beraten Sie, welches Gerät und welches Kältemittel zu Ihrem Haus passen, und erstellen Ihnen ein Angebot vom Meisterbetrieb. Ein paar Fotos vom geplanten Aufstellort helfen uns bei der ersten Einschätzung.',
          inquiry: 'Beratung anfragen',
          more: { label: 'Mehr zur Wärmepumpe', href: '/heizung#waermepumpe' },
        },
      },
      {
        heading: 'Wer darf an Kältemittelanlagen arbeiten?',
        text: ['Einbau, Wartung, Dichtheitsprüfung und das Absaugen von Kältemittel dürfen nur zertifizierte Fachkräfte und Betriebe übernehmen. Mit der neuen Verordnung gehören auch natürliche Kältemittel wie Propan und CO₂ ausdrücklich zur Ausbildung, weil für sie andere Sicherheitsregeln gelten. Händler dürfen Split-Geräte, die vor Ort befüllt oder angeschlossen werden müssen, an Privatkunden grundsätzlich nur verkaufen, wenn ein zertifizierter Betrieb den Einbau übernimmt und das nachgewiesen wird. Das gilt auch für Geräte mit vorbefüllten Leitungen, die im Internet angeboten werden.'],
      },
    ],
    faq: [
      { q: 'Ist R32 ab 2027 verboten?', a: 'Nein, nicht grundsätzlich. Ab 2027 dürfen neue Monoblock-Wärmepumpen bis 50 kW und neue Split-Wärmepumpen (Luft/Wasser) bis 12 kW kein R32 mehr enthalten. Split-Klimaanlagen mit R32 sind noch bis Ende 2028 erlaubt. Vorhandene Anlagen mit R32 dürfen ohne zeitliche Grenze weiterlaufen, gewartet und nachgefüllt werden.' },
      { q: 'Muss ich meine Klimaanlage oder Wärmepumpe 2027 austauschen?', a: 'Nein. Die F-Gase-Verordnung regelt den Verkauf neuer Geräte, nicht den Betrieb vorhandener Anlagen. Ihre Anlage darf weiterlaufen, gewartet und repariert werden. Ein Austausch lohnt sich erst, wenn das Gerät alt ist, oft ausfällt oder Reparaturen wegen teurer werdender Kältemittel unwirtschaftlich werden.' },
      { q: 'Darf meine R410A-Anlage noch nachgefüllt werden?', a: 'Ja. Seit 2026 ist bei der Wartung von Klimaanlagen und Wärmepumpen nur frisches Kältemittel mit einem GWP ab 2.500 verboten. R410A liegt mit 2.088 darunter. Weil die erlaubte Menge an F-Gasen ab 2027 fast halbiert wird, wird das Nachfüllen aber voraussichtlich teurer.' },
      { q: 'Welches Kältemittel ist zukunftssicher?', a: 'Natürliche Kältemittel wie Propan (R290, GWP 3) und CO₂ (R744, GWP 1). Sie fallen weder unter die Mengenbegrenzung noch unter die Verbote. Bei Monoblock-Wärmepumpen ist Propan schon heute üblich. Weil es brennbar ist, braucht es einen passenden Aufstellort und einen geschulten Fachbetrieb.' },
      { q: 'Gilt das auch für mobile Klimageräte?', a: 'Ja. Mobile Klimageräte für die Steckdose zählen zu den kompakten Geräten. Neue Geräte dürfen ab 2027 nur noch Kältemittel mit einem GWP unter 150 enthalten und ab 2032 gar keine F-Gase mehr. Die meisten mobilen Geräte im Handel arbeiten aber schon heute mit Propan.' },
      { q: 'Ist eine Wärmepumpe mit Propan gefährlich?', a: 'Nicht, wenn sie fachgerecht aufgestellt ist. Der Kältekreis ist geschlossen, und bei Monoblock-Geräten bleibt das Propan im Außengerät. Die Hersteller schreiben einen Schutzbereich vor, in dem keine Zündquellen, Kellerfenster oder Abläufe liegen dürfen. Deshalb legen wir den Aufstellort gemeinsam mit Ihnen fest, bevor das Gerät bestellt wird.' },
    ],
  },
  'waermepumpe-im-altbau': {
    title: 'Wärmepumpe im Altbau: Wann lohnt sie sich wirklich?',
    description: 'Funktioniert eine Wärmepumpe im Altbau? Worauf es bei Vorlauftemperatur, Heizkörpern und Dämmung ankommt und wie Sie Ihr Haus selbst testen.',
    excerpt: 'Eine Wärmepumpe braucht weder Fußbodenheizung noch ein frisch gedämmtes Haus. Entscheidend ist eine Zahl, die Sie selbst testen können.',
    alt: 'Installateur wartet das Außengerät einer Wärmepumpe an einer Hauswand',
    takeaways: [
      'Entscheidend ist die Vorlauftemperatur: Wird Ihr Haus mit rund 55 °C warm, ist es in der Regel für eine Wärmepumpe geeignet.',
      'Oft reichen einzelne größere Heizkörper und ein hydraulischer Abgleich statt einer Komplettsanierung.',
      'Eine Heizlastberechnung verhindert, dass die Anlage zu groß oder zu klein ausgelegt wird.',
    ],
    sections: [
      {
        heading: 'Der Mythos vom unsanierten Altbau',
        text: ['Lange galt: Wärmepumpen sind etwas für Neubauten mit Fußbodenheizung. In der Praxis laufen sie heute auch in vielen älteren Häusern zuverlässig, wie sie in Mannheim und der Region zu Tausenden stehen. Ob es passt, hängt weniger vom Baujahr ab als von einer Frage: Wie heiß muss das Heizungswasser sein, damit es im Haus warm wird?'],
      },
      {
        heading: 'Die entscheidende Zahl: die Vorlauftemperatur',
        text: [
          'Eine Wärmepumpe arbeitet umso sparsamer, je niedriger die Vorlauftemperatur ist, also die Temperatur, mit der das Wasser in die Heizkörper fließt. Als Faustregel gilt: Kommt das Haus auch an kalten Tagen mit rund 55 °C oder weniger aus, lässt sich eine Wärmepumpe wirtschaftlich betreiben.',
          'Das können Sie selbst ausprobieren. Stellen Sie an einem kalten Wintertag die Vorlauftemperatur Ihrer bestehenden Heizung auf 55 °C und drehen Sie die Thermostate auf. Bleiben alle Räume angenehm warm, ist das ein gutes Zeichen. Wird es in einzelnen Zimmern kühl, wissen Sie zugleich, wo nachgebessert werden muss.',
        ],
      },
      {
        heading: 'Was sich mit wenig Aufwand verbessern lässt',
        list: [
          'Einzelne Heizkörper gegen größere tauschen: Mehr Fläche bringt mehr Wärme bei niedrigerer Temperatur.',
          'Hydraulischer Abgleich: Jeder Heizkörper bekommt genau die Wassermenge, die er braucht.',
          'Oberste Geschossdecke oder Kellerdecke dämmen: vergleichsweise schnell gemacht und sofort spürbar.',
          'Fenster abdichten oder tauschen, wo es zieht.',
        ],
      },
      {
        heading: 'Planung: Heizlast, Aufstellort und Schall',
        text: ['Vor jedem Angebot steht eine Heizlastberechnung. Sie zeigt, wie viel Wärme Ihr Haus tatsächlich braucht. Eine zu große Wärmepumpe schaltet ständig ein und aus und verschleißt schneller, eine zu kleine muss an Frosttagen elektrisch nachheizen. Bei Reihen- und Doppelhäusern kommt der Aufstellort des Außengeräts dazu: Die Abstände zum Nachbarn müssen passen, und unter dem Schlafzimmerfenster steht es besser nicht.', 'Warum neue Wärmepumpen ab 2027 meist mit Propan arbeiten, erklären wir im Beitrag zur [F-Gase-Verordnung 2027](/ratgeber/f-gase-verordnung-2027).'],
      },
      {
        heading: 'Und die Förderung?',
        text: ['Für den Heizungstausch gibt es staatliche Förderung, deren Bedingungen sich immer wieder ändern. Wir nennen deshalb hier keine Zahlen, sondern prüfen im Gespräch den aktuellen Stand für Ihr Vorhaben. Wichtig: Klären Sie die Förderung, bevor Sie einen Auftrag verbindlich vergeben.'],
      },
    ],
  },

  'heizung-faellt-aus-was-tun': {
    title: 'Heizung fällt aus: 7 Dinge, die Sie selbst prüfen können',
    description: 'Heizung kalt? Diese sieben Punkte prüfen Sie selbst, bevor Sie den Notdienst rufen. Und bei diesen Warnzeichen sollten Sie sofort anrufen.',
    excerpt: 'Kalte Heizkörper am Sonntagabend: Oft steckt eine Kleinigkeit dahinter. Diese sieben Punkte prüfen Sie in wenigen Minuten selbst.',
    alt: 'Frau in einer Decke wärmt ihre Hände an einem Heizkörper',
    takeaways: [
      'Thermostat, Wasserdruck und Sicherung sind die häufigsten Ursachen und schnell geprüft.',
      'Die Entstörtaste nur einmal drücken. Springt die Heizung nicht an, liegt ein Defekt vor.',
      'Bei Gasgeruch nichts schalten, Fenster öffnen, das Haus verlassen und von draußen den Störungsdienst rufen.',
    ],
    sections: [
      {
        heading: 'Erst prüfen, dann anrufen',
        text: ['Wenn die Heizung ausfällt, ist nicht immer gleich die Anlage defekt. Mit den folgenden Punkten finden Sie die häufigsten Ursachen selbst. Und falls nicht, können Sie uns am Telefon genau sagen, was Sie schon geprüft haben. Das spart Zeit bei der Fehlersuche.'],
      },
      {
        heading: 'Die 7-Punkte-Checkliste',
        list: [
          'Thermostate: Sind Raumthermostat und Heizkörperventile aufgedreht? Bei Funkthermostaten die Batterien prüfen.',
          'Betriebsart: Steht die Regelung versehentlich auf Sommerbetrieb, Absenkung oder Urlaub?',
          'Strom: Ist der Heizungsnotschalter eingeschaltet und die Sicherung im Sicherungskasten drin?',
          'Wasserdruck: Zeigt das Manometer am Kessel einen Wert im grünen Bereich? Im Einfamilienhaus liegt er meist zwischen 1 und 2 bar.',
          'Luft im System: Gluckern die Heizkörper oder werden sie nur unten warm, hilft Entlüften.',
          'Störcode: Zeigt das Display einen Fehlercode? Notieren Sie ihn, er hilft bei der Diagnose.',
          'Brennstoff: Ist bei einer Ölheizung noch Öl im Tank? Ist bei einer Gasheizung der Gashahn geöffnet?',
        ],
      },
      {
        heading: 'Die Entstörtaste: einmal, nicht öfter',
        text: ['Viele Heizungen haben eine Entstörtaste. Drücken Sie sie einmal und warten Sie einige Minuten. Geht die Anlage wieder auf Störung, hat das einen Grund. Mehrfaches Entstören kann den Schaden vergrößern.'],
      },
      {
        heading: 'Wann Sie sofort anrufen sollten',
        list: [
          'Es riecht nach Gas oder Abgas.',
          'Wasser tritt an Kessel, Leitungen oder Heizkörpern aus.',
          'Der Wasserdruck fällt immer wieder ab.',
          'Die Heizung geht nach dem Entstören erneut auf Störung.',
        ],
        more: ['Bei Gasgeruch gilt: keine Lichtschalter und keine Klingel betätigen, Fenster öffnen, das Haus verlassen und von draußen den Störungsdienst Ihres Gasnetzbetreibers anrufen. In allen anderen Fällen erreichen Sie unseren Notdienst rund um die Uhr unter {phone}.', 'Damit es gar nicht erst so weit kommt, hilft ein kurzer Check im Herbst. Wie das geht, lesen Sie in unserem Beitrag [Heizung winterfit machen](/ratgeber/heizung-winterfit-machen).'],
      },
    ],
  },

  'badsanierung-ablauf-dauer-fehler': {
    title: 'Badsanierung: Ablauf, Dauer und die häufigsten Fehler',
    description: 'So läuft eine Badsanierung ab: von der Planung über Leitungen und Abdichtung bis zur Abnahme. Mit den Fehlern, die später teuer werden.',
    excerpt: 'Ein neues Bad soll Jahrzehnte halten. Umso wichtiger ist, was vor dem Fliesen passiert und später niemand mehr sieht.',
    alt: 'Freistehende weiße Badewanne mit Standarmatur in einem grau gefliesten Bad',
    takeaways: [
      'Die Reihenfolge zählt: erst Planung und Leitungen, dann Abdichtung, dann Fliesen und Endmontage.',
      'Alte Leitungen gehören geprüft, solange die Wand offen ist. Später wird es teuer.',
      'Wer heute bodengleich und mit Reserven plant, muss später nicht noch einmal umbauen.',
    ],
    sections: [
      {
        heading: 'So läuft eine Badsanierung ab',
        list: [
          'Bestandsaufnahme vor Ort: Maße, Leitungen, Wünsche und Budget.',
          'Planung und Angebot: Grundriss, Ausstattung und ein klarer Ablauf.',
          'Demontage: Das alte Bad kommt raus, Flur und Treppenhaus werden geschützt.',
          'Rohinstallation: Wasser-, Abwasser- und Heizungsleitungen werden geprüft und erneuert.',
          'Abdichtung: Dusch- und Wannenbereich werden fachgerecht abgedichtet.',
          'Fliesen und Oberflächen.',
          'Endmontage: Sanitärobjekte, Armaturen und Heizkörper.',
          'Abnahme: Wir erklären Ihnen alles und dokumentieren die Arbeiten.',
        ],
      },
      {
        heading: 'Wie lange dauert das?',
        text: ['Das hängt vom Umfang ab. Ein Komplettbad mit neuen Leitungen dauert länger als der Tausch von Wanne gegen Dusche. Trocknungszeiten für Estrich, Putz und Abdichtung lassen sich nicht abkürzen, und die Lieferzeiten für Sanitärobjekte sollten vor dem ersten Abrisstag geklärt sein. Einen Zeitplan für Ihr Bad bekommen Sie von uns mit dem Angebot.'],
      },
      {
        heading: 'Die häufigsten Fehler',
        list: [
          'Alte Leitungen bleiben in der Wand, obwohl sie am Ende ihrer Lebensdauer sind.',
          'An der Abdichtung wird gespart. Feuchteschäden zeigen sich oft erst nach Jahren.',
          'Zu wenig Steckdosen, Stauraum und Licht eingeplant.',
          'Die Lüftung wird vergessen, vor allem in innenliegenden Bädern.',
          'Barrierefreiheit wird auf später verschoben.',
        ],
      },
      {
        heading: 'Barrierefrei gleich mitdenken',
        text: ['Eine bodengleiche Dusche, eine breitere Tür und Wandverstärkungen für spätere Haltegriffe machen bei einer Sanierung wenig Mehraufwand. Nachträglich wird es deutlich aufwendiger. Auch wenn Sie heute keinen Bedarf haben: Ihr Bad soll in zwanzig Jahren noch zu Ihnen passen.'],
      },
      {
        heading: 'Früh klären, wer was macht',
        text: ['Bei einer Badsanierung greifen Sanitär, Heizung, Elektro und Fliesen ineinander. Klären Sie vor dem Start, wer welche Arbeiten übernimmt und in welcher Reihenfolge. Wir besprechen das mit Ihnen bei der Besichtigung und halten den Ablauf im Angebot fest.'],
      },
    ],
  },

  'hartes-wasser-mannheim-kalk': {
    title: 'Hartes Wasser in Mannheim: Was Kalk im Haus anrichtet',
    description: 'Mannheimer Trinkwasser ist hart. Was Kalk mit Armaturen, Leitungen und Warmwasserbereitern macht und wann sich eine Enthärtungsanlage lohnt.',
    excerpt: 'Weiße Ränder an der Armatur sind nur der sichtbare Teil. Was Kalk in Leitungen und Geräten anrichtet und was wirklich dagegen hilft.',
    alt: 'Nahaufnahme des Strahlreglers an einem Wasserhahn',
    takeaways: [
      'Das Trinkwasser in Mannheim liegt nach Angaben des Versorgers MVV bei rund 20 °dH und damit im Härtebereich „hart“.',
      'Kalk fällt vor allem dort aus, wo Wasser erwärmt wird: im Warmwasserbereiter, in der Waschmaschine, am Duschkopf.',
      'Eine Enthärtungsanlage schützt die Installation, braucht aber regelmäßige Wartung.',
    ],
    sections: [
      {
        heading: 'Wie hart ist das Wasser in Mannheim?',
        text: [
          'Die Wasserhärte gibt an, wie viel Calcium und Magnesium im Wasser gelöst sind. In Deutschland gelten drei Härtebereiche: weich (unter 8,4 °dH), mittel (8,4 bis 14 °dH) und hart (über 14 °dH). Die MVV gibt für Mannheim eine Gesamthärte von rund 20 °dH an. Den aktuellen Wert für Ihre Adresse finden Sie auf der Website des Versorgers.',
          'Hartes Wasser ist gesundheitlich unbedenklich. Für die Hausinstallation ist es aber eine Dauerbelastung.',
        ],
      },
      {
        heading: 'Was Kalk anrichtet',
        list: [
          'Warmwasserbereiter und Heizstäbe verkalken und brauchen mehr Energie.',
          'Strahlregler und Duschköpfe setzen sich zu, der Wasserstrahl wird schwächer.',
          'Armaturen und Thermostatventile werden schwergängig.',
          'Waschmaschine, Spülmaschine und Kaffeemaschine verschleißen schneller.',
          'Auf Fliesen, Glas und Armaturen bleiben weiße Ränder zurück.',
        ],
      },
      {
        heading: 'Was Sie selbst tun können',
        text: ['Strahlregler und Duschköpfe lassen sich abschrauben und in Essig- oder Zitronensäure entkalken. Dosieren Sie Waschmittel nach dem Härtebereich „hart“ und entkalken Sie Geräte nach Herstellerangabe. Warmwasserspeicher sollten regelmäßig gewartet und bei Bedarf entkalkt werden.'],
      },
      {
        heading: 'Wann sich eine Enthärtungsanlage lohnt',
        text: [
          'Eine Enthärtungsanlage wird hinter dem Hauswasserfilter eingebaut und tauscht Calcium und Magnesium gegen Natrium aus. Sie schützt die gesamte Installation und alle angeschlossenen Geräte. Sinnvoll ist sie vor allem bei hartem Wasser in Verbindung mit neuen Leitungen, einer neuen Heizung mit Warmwasserspeicher oder einem frisch sanierten Bad.',
          'Wichtig zu wissen: Die Anlage braucht Regeneriersalz und eine regelmäßige Wartung. Das Wasser wird dabei nicht auf null enthärtet, sondern auf einen mittleren Wert eingestellt. Welche Größe und welches Verfahren zu Ihrem Haushalt passen, klären wir bei einem Termin vor Ort.',
          'Wie Filter und Enthärtung zusammenspielen und worauf es bei der Hygiene im Warmwasser ankommt, lesen Sie in unserem Beitrag [Trinkwasserhygiene](/ratgeber/trinkwasserhygiene).',
        ],
      },
    ],
  },

  'klimaanlage-nachruesten-split-anlage': {
    title: 'Klimaanlage nachrüsten: Das sollten Sie vorher wissen',
    description: 'Split-Klimaanlage nachrüsten: Split oder Monoblock, der richtige Platz für das Außengerät, Zustimmung von Vermieter oder WEG, Einbau und Wartung.',
    excerpt: 'Dachgeschoss, Homeoffice, Schlafzimmer: Wer im Sommer nicht mehr schwitzen will, sollte vor dem Kauf fünf Fragen klären.',
    alt: 'Frau steuert eine Wandklimaanlage im Schlafzimmer mit einem Tablet',
    takeaways: [
      'Fest installierte Split-Anlagen kühlen leiser und sparsamer als mobile Monoblockgeräte.',
      'Der Einbau gehört in die Hand eines zertifizierten Fachbetriebs, weil mit Kältemittel gearbeitet wird.',
      'Mieter und Wohnungseigentümer brauchen vor dem Einbau die Zustimmung von Vermieter oder Eigentümergemeinschaft.',
    ],
    sections: [
      {
        heading: 'Split-Anlage oder mobiles Gerät?',
        text: ['Mobile Monoblockgeräte sind schnell gekauft, aber laut, und der Abluftschlauch im gekippten Fenster lässt warme Luft wieder herein. Eine Split-Anlage besteht aus einem leisen Innengerät und einem Außengerät, die über eine dünne Kältemittelleitung verbunden sind. Sie kühlt gleichmäßiger, verbraucht für dieselbe Leistung weniger Strom und ist im Schlafzimmer kaum zu hören.'],
      },
      {
        heading: 'Der richtige Platz für Innen- und Außengerät',
        text: ['Das Innengerät sollte die Luft frei in den Raum blasen können und nicht direkt auf Bett oder Schreibtisch gerichtet sein. Das Außengerät braucht einen festen, gut belüfteten Platz an der Fassade, auf dem Balkon oder am Boden. Wir achten auf kurze Leitungswege und darauf, dass das Gerät weder Sie noch Ihre Nachbarn stört.'],
      },
      {
        heading: 'Brauche ich eine Genehmigung?',
        text: ['Im eigenen Einfamilienhaus in der Regel nicht. In einer Eigentumswohnung muss die Eigentümergemeinschaft zustimmen, weil die Fassade verändert wird. Mieter brauchen die Erlaubnis des Vermieters, und bei denkmalgeschützten Gebäuden gelten zusätzliche Auflagen. Klären Sie das vor der Bestellung. Die nötigen Angaben zum Gerät bekommen Sie von uns.'],
      },
      {
        heading: 'Kühlen und heizen mit einem Gerät',
        text: ['Moderne Split-Anlagen sind Luft-Luft-Wärmepumpen. Sie kühlen im Sommer und können in der Übergangszeit auch heizen. Das ist praktisch für Dachgeschoss, Wintergarten oder Büro, wenn die Zentralheizung noch aus ist.'],
      },
      {
        heading: 'Einbau und Wartung',
        text: ['Kälteanlagen dürfen nur von zertifizierten Fachbetrieben installiert und in Betrieb genommen werden. Nach dem Einbau reicht es, die Filter des Innengeräts regelmäßig zu reinigen und die Anlage in festen Abständen warten zu lassen. So bleibt die Luft hygienisch und die Leistung erhalten.', 'Welche Kältemittel ab 2027 noch erlaubt sind, lesen Sie in unserem Beitrag zur [F-Gase-Verordnung 2027](/ratgeber/f-gase-verordnung-2027).'],
      },
    ],
  },
};

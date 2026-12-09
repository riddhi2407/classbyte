// Exact syllabus. Format: "Chapter|Term=Meaning;Term=Meaning". Each term becomes a lesson, a note and a quiz question.
const RAW = {
  1: ['Introduction to Computer|Computer=An electronic machine that follows instructions;Monitor=Screen that shows pictures and text;Keyboard=Used to type letters and numbers;Mouse=Used to point and click on the screen;CPU=The brain of the computer',
      'Uses of Computer|School=Computers help us learn our lessons;Games=Computers let us play fun games;Drawing=We can draw pictures on a computer;Bank=Computers keep money records safe;Internet=Lets us watch videos and find information',
      'Parts of Computer|Monitor=Shows what the computer is doing;CPU=Box that processes all the work;Speaker=Gives out sound;Mouse=Moves the pointer on the screen;Printer=Prints pages on paper'],
  2: ['Computer Devices|Desktop=A computer used on a table;Laptop=A portable computer with a battery;Tablet=A touch screen computer;Smartphone=A phone that works like a small computer;Smart TV=A TV that connects to the internet',
      'Keyboard|Enter key=Moves to a new line;Space bar=Adds a gap between words;Backspace=Erases the letter before the cursor;Shift key=Types capital letters;Caps Lock=Keeps all letters capital',
      'Mouse|Left click=Selects an item;Double click=Opens a file or folder;Right click=Shows a menu of options;Scroll wheel=Moves a page up and down;Drag=Moves an item while holding the button'],
  3: ['Input Devices|Keyboard=Sends typed text to the computer;Scanner=Copies a paper picture into the computer;Microphone=Takes sound into the computer;Webcam=Takes video into the computer;Joystick=Used to control games',
      'Output Devices|Monitor=Shows the result as a picture;Printer=Gives the result on paper;Speaker=Gives the result as sound;Projector=Shows the screen on a wall;Headphones=Let one person listen privately',
      'Storage Devices|Hard disk=Stores large data inside the computer;Pen drive=Small device to carry files;CD or DVD=Disc that stores music and videos;Memory card=Used in phones and cameras;Cloud storage=Saves files on the internet'],
  4: ['Computer Fundamentals|Hardware=Parts of a computer we can touch;Software=Programs that tell the computer what to do;Data=Raw facts and figures;Memory=Place where the computer keeps information;Operating System=Software that runs the computer',
      'Keyboard Shortcuts|Ctrl+C=Copies the selected item;Ctrl+V=Pastes the copied item;Ctrl+X=Cuts the selected item;Ctrl+Z=Undoes the last action;Ctrl+S=Saves the file',
      'Introduction to Paint|Brush=Draws freehand strokes;Eraser=Removes parts of a drawing;Fill with color=Fills a closed shape with color;Shapes=Draws circles, squares and lines;Text tool=Adds words to a picture'],
  5: ['MS Paint|Canvas=The drawing area;Pencil=Draws thin lines;Select tool=Chooses a part of the picture;Resize=Changes the picture size;Save as=Stores the picture with a file name',
      'MS Word|Font=The style of the letters;Bold=Makes text thick and dark;Alignment=Places text left, center or right;Spell check=Finds spelling mistakes;Header=Text at the top of every page',
      'Computer Hardware|Motherboard=Main circuit board that joins all parts;RAM=Temporary memory used while working;Hard disk=Permanent storage of data;Processor=Does the calculations;Power supply=Gives electricity to all parts'],
  6: ['MS Word|Table=Arranges text in rows and columns;Bullets=Lists points with symbols;Page margin=Blank space at the page edges;Find and Replace=Changes a word everywhere;Print preview=Shows how the page will print',
      'MS Excel|Cell=Box where a row and a column meet;Row=Horizontal line of cells;Column=Vertical line of cells;Formula=Starts with an equals sign and calculates;Worksheet=One page of a workbook',
      'PowerPoint Basics|Slide=One page of a presentation;Layout=Arrangement of items on a slide;Transition=Effect while changing slides;Animation=Moves items on a slide;Slide show=Runs the presentation on full screen'],
  7: ['Algorithm|Algorithm=Step by step way to solve a problem;Input=Data given to start;Output=The result that we get;Step=One clear action;Sequence=Steps done in the right order',
      'Flowchart|Oval=Start or stop symbol;Rectangle=Process or action symbol;Diamond=Decision symbol with yes or no;Arrow=Shows the flow direction;Parallelogram=Input or output symbol',
      'MS Excel|SUM=Adds a range of numbers;AVERAGE=Finds the mean of numbers;Chart=Shows data as a picture;Sorting=Arranges data in order;Cell reference=Name of a cell like A1',
      'Internet Basics|Browser=Software used to open websites;URL=Address of a website;Search engine=Finds information on the web;Email=Message sent over the internet;Download=Copying a file from the internet'],
  8: ['Advanced Computer Basics|Binary=Number system using 0 and 1;Bit=Smallest unit of data;Byte=Group of 8 bits;Compiler=Translates a program into machine code;Network=Computers connected to share data',
      'HTML Introduction|HTML=Language used to make web pages;Tag=Keyword inside angle brackets;Heading=Tags from h1 to h6;Anchor tag=Creates a link;Image tag=Shows a picture on a page',
      'Internet and Cyber Safety|Password=Secret word that protects an account;Phishing=Fake messages that steal information;Virus=Harmful program that spreads;Cyberbullying=Hurting others online;Firewall=Blocks unsafe network traffic',
      'PowerPoint|Master slide=Controls the design of all slides;Hyperlink=Jumps to a page or website;Insert media=Adds audio or video;Custom animation=Controls how items appear;Rehearse timings=Practises slide timing'],
};
const MR = { 1: 'संगणकाची ओळख आणि त्याचे भाग शिका.', 2: 'की-बोर्ड, माउस आणि संगणक साधने शिका.', 3: 'इनपुट, आउटपुट आणि स्टोरेज उपकरणे शिका.', 4: 'संगणक मूलतत्त्वे, शॉर्टकट आणि पेंट शिका.', 5: 'एमएस पेंट, वर्ड आणि हार्डवेअर शिका.', 6: 'वर्ड, एक्सेल आणि पॉवरपॉइंट शिका.', 7: 'अल्गोरिदम, फ्लोचार्ट, एक्सेल आणि इंटरनेट शिका.', 8: 'प्रगत संगणक, HTML आणि सायबर सुरक्षा शिका.' };
const parse = (s) => { const [name, t] = s.split('|'); return { name, terms: t.split(';').map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }) }; };

export const buildClasses = () => Object.keys(RAW).map((k) => ({ no: +k, name: `Class ${k}`, mediums: ['Marathi', 'Semi-English'], mr: MR[k],
  en: `Learn ${RAW[k].map((c) => parse(c).name).join(', ')}.`, chapters: RAW[k].map((c) => parse(c).name) }));
export const buildLessons = () => {
  const out = [];
  Object.keys(RAW).forEach((k) => RAW[k].forEach((c, ci) => { const { name, terms } = parse(c);
    terms.forEach(([title, note], i) => out.push({ id: `c${k}-${ci + 1}-${i + 1}`, cls: +k, chapter: name, title, note, video: '', order: i + 1 })); }));
  return out;
};

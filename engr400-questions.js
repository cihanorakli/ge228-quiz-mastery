// ENGR 400 vize soru bankası. Kaynaklar: ENGR400_Vize_42_Soru_Dogrulanmis.json ve ENGR400_Lecture_1_5_25_Yeni_Vize_Sorusu.json
const engr400QuestionsData = 
[
  {
    "question": "Which one of the following is a characteristic of a profession?",
    "options": [
      "Extensive period of training",
      "Ethical standards",
      "Knowledge and skills vital to the well-being of society",
      "All of above"
    ],
    "answer": 3,
    "hint": "Mesleğin uzun eğitim, topluma faydalı uzmanlık ve etik standart özellikleri var; bu yüzden tümü.",
    "origin": "past_exam"
  },
  {
    "question": "Choose the correct statement about the profession.",
    "options": [
      "Profession does not require an extensive period of training",
      "Profession lacks a high degree of autonomy in the workplace",
      "No ethical standards are embedded into profession",
      "Profession possesses knowledge and skills vital to the well-being of society"
    ],
    "answer": 3,
    "hint": "Notlar uzun eğitim, mesleki özerklik ve etik standartları olumlu nitelikler sayar; yalnız D doğru.",
    "origin": "past_exam"
  },
  {
    "question": "Which one below is not among the aims of our course?",
    "options": [
      "To provide workplace standards in an explicit manner",
      "To help you to detect possible ethical problems in working life",
      "To help you to analyze ethical problems",
      "To create awareness of ethical issues"
    ],
    "answer": 0,
    "hint": "Dersin hedefleri farkındalık, etik sorunları tespit, analiz ve çözüm; işyeri standartlarını bizzat belirlemek değil.",
    "origin": "past_exam"
  },
  {
    "question": "Which occupation below is not a profession?",
    "options": [
      "Medical doctor",
      "Plumber",
      "School teacher",
      "Engineer"
    ],
    "answer": 1,
    "hint": "Notların profesyonel örnekleri doktor, öğretmen, mühendis vb.; tesisatçı sınavın meslek/profesyon kriterlerine göre istisna.",
    "origin": "past_exam"
  },
  {
    "question": "Ethical decisions can be made using",
    "options": [
      "Ethical codes",
      "Workplace standards",
      "Laws",
      "All of them"
    ],
    "answer": 3,
    "hint": "Etik karar için kod, yasa ve meslek standartlarının tümü kullanılabilir.",
    "origin": "past_exam"
  },
  {
    "question": "Why did we review the 20 greatest engineering achievements of the 20th century?",
    "options": [
      "To show that engineering designs may contain flaws",
      "To discuss the preamble of code of ethics practically",
      "To highlight the fact that most technologies come with double implications",
      "To give examples for moral values and for ethical considerations"
    ],
    "answer": 2,
    "hint": "Teknolojinin yararlarıyla birlikte etik/zararlı yan etkileri olabilir.",
    "origin": "past_exam"
  },
  {
    "question": "Choose the definition of the micro issue in the ethical context.",
    "options": [
      "A micro issue is an effect regarding the minimum number of people in the project",
      "A micro issue considers a global effect such as environmental concern",
      "A micro issue is a decision made by individuals in the design of the project",
      "None of above"
    ],
    "answer": 2,
    "hint": "Mikro konular bireylerin/şirketlerin proje tasarımındaki kararlarıdır.",
    "origin": "past_exam"
  },
  {
    "question": "Considering the design of SUV cars, which one cannot be regarded as a macro issue?",
    "options": [
      "Being stable/instable to rollovers",
      "Excessive air pollution",
      "Design of the tires",
      "Gas-guzzling"
    ],
    "answer": 2,
    "hint": "Lastik tasarımı mikro; devrilme güvenliği, çevre kirliliği, yakıt tüketimi makro.",
    "origin": "past_exam"
  },
  {
    "question": "Which one is not one of the reasons of moral problems that we discussed in the class?",
    "options": [
      "Incompetence",
      "Safety",
      "Silo-mentality",
      "Lack of vision"
    ],
    "answer": 1,
    "hint": "Vizyon eksikliği, yetersizlik ve silo mentality ahlaki sorun nedenleridir; safety bir etik değerdir, nedenler listesi değildir.",
    "origin": "past_exam"
  },
  {
    "question": "In class, we discussed the reasons for moral problems. Which one below is among those reasons?",
    "options": [
      "Silo mentality",
      "Code of ethics",
      "Cost of safety improvements",
      "None of them"
    ],
    "answer": 0,
    "hint": "Liste silo mentality kavramını açıkça içerir.",
    "origin": "past_exam"
  },
  {
    "question": "Complete the following sentence: “Ethical dilemmas occur when …”",
    "options": [
      "Micro issues are greater than macro issues",
      "Moral values are in conflict",
      "Ethical standards are satisfied",
      "None of above"
    ],
    "answer": 1,
    "hint": "Etik ikilem ahlaki gerekçelerin/değerlerin çatışmasıdır.",
    "origin": "past_exam"
  },
  {
    "question": "Which one is a moral value?",
    "options": [
      "Protection of the environment",
      "Public health",
      "Liability to the employer",
      "All of them"
    ],
    "answer": 3,
    "hint": "Çevreyi koruma, kamu sağlığı ve işverene sadakat ders bağlamında ahlaki yükümlülük/değerlerdir.",
    "origin": "past_exam"
  },
  {
    "question": "Which one of the following is a step in resolving ethical dilemmas?",
    "options": [
      "Moral clarity",
      "Conceptual clarity",
      "Being informed about the facts",
      "All of above"
    ],
    "answer": 3,
    "hint": "Moral clarity, conceptual clarity ve bilgi/facts edinme çözüm adımlarıdır.",
    "origin": "past_exam"
  },
  {
    "question": "Ethical issues in the professional life can be handled by applying …",
    "options": [
      "Code of ethics",
      "The law",
      "The standards of the profession",
      "All of above"
    ],
    "answer": 3,
    "hint": "Etik sorunlarda kod, hukuk ve meslek standartları birlikte kullanılır.",
    "origin": "past_exam"
  },
  {
    "question": "What is the message of the case Ford Pinto in the ethical context?",
    "options": [
      "Macro issues like design of a car is crucial",
      "Sometimes law may lag behind, abiding the law is not enough always",
      "Many cars are gas guzzling and open to rollovers",
      "Often managers can be under huge pressure"
    ],
    "answer": 1,
    "hint": "Ford Pinto üzerinden yasal uyumun her zaman etik bakımdan yeterli olmadığı vurgulanır; D de olayda doğru olabilen ama ana mesaj olmayan bilgi içerir.",
    "origin": "past_exam"
  },
  {
    "question": "What is the main theme of the Citicorp example for our course?",
    "options": [
      "Professional and corporate responsibility",
      "Creativity",
      "Complexity in architecture",
      "None of them"
    ],
    "answer": 0,
    "hint": "Citicorp vakası mesleki ve kurumsal sorumluluk için ele alınır.",
    "origin": "past_exam"
  },
  {
    "question": "What is the ethical dilemma of LeMessurier in the Citicorp case?",
    "options": [
      "Responsibility to various financial constituencies (company, co-workers etc.) vs. safety of the people",
      "Safety vs. efficiency",
      "Avoiding deceptive acts vs. welfare of the public",
      "Welfare of the public vs. environment"
    ],
    "answer": 0,
    "hint": "Güvenlik sorumluluğu ile mali taraflara/itibara ilişkin sorumlulukların çatışmasıdır.",
    "origin": "past_exam"
  },
  {
    "question": "Which one below states the ethical dilemma of the engineer in the Gilbane Gold case?",
    "options": [
      "Protection of the environment vs. corporate finances",
      "Pursuing engineer’s own career vs. public safety",
      "Liability to the employer vs. safety",
      "All of them"
    ],
    "answer": 3,
    "hint": "Çevre/kamu sağlığı, işverenin itibarı/maliyeti ve kişisel kariyer gibi birden çok değer çatışır.",
    "origin": "past_exam"
  },
  {
    "question": "Mark the relevant code for the Challenger disaster.",
    "options": [
      "Engineers shall perform services only in the areas of their competence",
      "Engineers shall associate only with reputable persons or organizations",
      "If engineers’ judgment is overruled under circumstances that endanger life or property, they shall notify their employer or client and such other authority as may be appropriate",
      "Engineers shall reject bribery in all its forms"
    ],
    "answer": 2,
    "hint": "Hayatı tehlikeye atan durumda mühendis kararı bastırılırsa işverene ve uygun makamlara bildirim gerekir; Challenger ile bağlanır.",
    "origin": "past_exam"
  },
  {
    "question": "Which one is not a section of NSPE code of ethics?",
    "options": [
      "Fundamental Canons",
      "Rules of Practice",
      "Moral Statements",
      "Professional Obligations"
    ],
    "answer": 2,
    "hint": "NSPE dört bölümden oluşur; Moral Statements diye bir bölüm yoktur.",
    "origin": "past_exam"
  },
  {
    "question": "Which one is not a use of code of ethics?",
    "options": [
      "They serve as reference for ethical decision making",
      "They are commitments to the ethical standards",
      "They serve as a supporting document for engineers in their action to ethical problems",
      "They are replacement for laws for ethical conduct"
    ],
    "answer": 3,
    "hint": "Etik kodları yasaların yerine geçmez.",
    "origin": "past_exam"
  },
  {
    "question": "Which one below is not among the fundamental canons?",
    "options": [
      "Engineers shall perform services only in areas of their competence",
      "Engineers shall not be influenced in their professional duties by conflicting interests",
      "Engineers shall issue public statements only in an objective and truthful manner",
      "Engineers shall act for each employer or client as faithful agents or trustees"
    ],
    "answer": 1,
    "hint": "Çıkar çatışmasından etkilenmeme yükümlülüğü Fundamental Canons altı maddesinde değil, Professional Obligations bölümündedir.",
    "origin": "past_exam"
  },
  {
    "question": "What is the function of the Preamble in the NSPE code of ethics?",
    "options": [
      "It defines ground principles of the profession",
      "It contains practical information about the application of the codes",
      "It serves as an introduction referring to moral values",
      "None of above"
    ],
    "answer": 2,
    "hint": "Preamble etik değerlerle ilişki kuran giriş bölümüdür.",
    "origin": "past_exam"
  },
  {
    "question": "What is the function of the fundamental canons of the NSPE code of ethics?",
    "options": [
      "They serve as an introduction referring to the moral values",
      "They define ground principles of the profession",
      "They contain practical information about the application of the codes",
      "All of above"
    ],
    "answer": 1,
    "hint": "Fundamental Canons temel ilkeleri ve yükümlülükleri belirler.",
    "origin": "past_exam"
  },
  {
    "question": "What is the content of the Rules of Practice of the NSPE code of ethics?",
    "options": [
      "Fundamental and principal obligations",
      "Guidelines describing the standards of the profession",
      "Items containing the existing laws related to engineering",
      "Practical information for application of canons"
    ],
    "answer": 3,
    "hint": "Rules of Practice: Fundamental Canons uygulamasına dönük kurallar; Professional Obligations ile karıştırılmamalı.",
    "origin": "past_exam"
  },
  {
    "question": "What is the content of the Professional Obligations of NSPE code of ethics?",
    "options": [
      "Fundamental principles and obligations",
      "Guidelines describing the standards of the profession",
      "Items containing the existing laws related to engineering",
      "Practical information for application of canons"
    ],
    "answer": 1,
    "hint": "Professional Obligations mesleki davranış standartlarına ilişkin yönergeler içerir.",
    "origin": "past_exam"
  },
  {
    "question": "Which one of the following has the highest priority in NSPE code of ethics?",
    "options": [
      "Reputation of the profession",
      "Employer’s well-being",
      "Safety of the public",
      "None of above"
    ],
    "answer": 2,
    "hint": "Birinci ve en öncelikli ilke kamu sağlığı/güvenliği/refahıdır.",
    "origin": "past_exam"
  },
  {
    "question": "What design defect was central to the Ford Pinto ethical controversy described in the lectures?",
    "options": [
      "A faulty navigation computer",
      "A fuel-tank location that could lead to an explosion during a collision",
      "An aircraft wing that cracked at low temperatures",
      "An unstable elevator in a skyscraper"
    ],
    "answer": 1,
    "hint": "Ford Pinto yakıt deposunun yerleşimi çarpışmada patlama riski doğuruyordu.",
    "origin": "ai_authored"
  },
  {
    "question": "Which ability is best described as moral imagination?",
    "options": [
      "Memorizing existing regulations",
      "Developing alternative and creative solutions to practical ethical difficulties",
      "Ignoring other stakeholders",
      "Accepting a manager’s first proposal without question"
    ],
    "answer": 1,
    "hint": "Moral imagination alternatif ve yaratıcı etik çözümler arama becerisidir.",
    "origin": "ai_authored"
  },
  {
    "question": "A child playing with matches starts a fire, while the parents are morally answerable for leaving the child unattended. Which type of responsibility describes the child causing the fire?",
    "options": [
      "Legal responsibility",
      "Job responsibility",
      "Causal responsibility",
      "Professional obligation"
    ],
    "answer": 2,
    "hint": "Yangına doğrudan neden olmak causal responsibility, ahlaki sorumluluk ayrı olabilir.",
    "origin": "ai_authored"
  },
  {
    "question": "When an engineer is required to explain and justify why they acted in a certain way, which aspect of responsibility is involved?",
    "options": [
      "Autonomy",
      "Accountability",
      "Monopoly",
      "Efficiency"
    ],
    "answer": 1,
    "hint": "Accountability, davranışı gerekçelendirme ve açıklama yükümlülüğüdür.",
    "origin": "ai_authored"
  },
  {
    "question": "According to the lecture notes, which statement about a corporation is correct?",
    "options": [
      "Corporations cannot be morally evaluated",
      "Only individual employees can be accountable",
      "Corporations also have obligations and can be accountable or blameworthy",
      "Corporate responsibility concerns profit only"
    ],
    "answer": 2,
    "hint": "Şirketlerin de yükümlülükleri, hesap verebilirliği ve övülebilir/kınanabilir eylemleri vardır.",
    "origin": "ai_authored"
  },
  {
    "question": "What problem resulted from detachable pull tabs on early aluminum beverage cans?",
    "options": [
      "They improved recycling automatically",
      "They caused litter and potential harm to people, fish, and other animals",
      "They made aluminum unusable for drinks",
      "They eliminated the need for any safety testing"
    ],
    "answer": 1,
    "hint": "Çıkarılan açma halkaları çevre kirliliği ve canlılar için yaralanma riski oluşturdu.",
    "origin": "ai_authored"
  },
  {
    "question": "Before treating an ethical conflict as a choice between obeying a supervisor and immediately reporting externally, which step calls for considering realistic alternatives?",
    "options": [
      "Being informed about the options",
      "Professional monopoly",
      "Cost accounting only",
      "Maintaining silence"
    ],
    "answer": 0,
    "hint": "Sadece iki seçeneğe sıkışmadan gerçekçi çözüm alternatiflerini incelemek gerekir.",
    "origin": "ai_authored"
  },
  {
    "question": "In NSPE BER Case 93-7, what was the principal ethical concern about signing a secrecy agreement that allowed disclosure only if ordered by a court?",
    "options": [
      "It could prevent disclosure needed to protect public safety",
      "It would automatically raise the engineer’s salary",
      "It would eliminate engineering documentation",
      "It would require the engineer to change employers"
    ],
    "answer": 0,
    "hint": "BER 93-7 gizlilik ile kamu güvenliği bildirim görevinin çatışmasıdır.",
    "origin": "ai_authored"
  },
  {
    "question": "What technical issue concerned Morton Thiokol engineers before the Challenger launch?",
    "options": [
      "A crack in the aluminum can opener",
      "Loss of O-ring resilience in low temperatures",
      "A faulty airport cost-benefit report",
      "An overloaded bridge elevator"
    ],
    "answer": 1,
    "hint": "Challenger O-ringlerinin düşük sıcaklıktaki esnekliği sorunluydu.",
    "origin": "ai_authored"
  },
  {
    "question": "What should an engineer do if their judgment is overruled in circumstances endangering life or property, according to the cited NSPE rule?",
    "options": [
      "Remain silent to protect the employer",
      "Delete the unsafe design from all records",
      "Notify the employer or client and other appropriate authority",
      "Approve the work because the decision was made by management"
    ],
    "answer": 2,
    "hint": "Tehlike durumunda itiraz/uyarı uygun mercilere iletilmelidir.",
    "origin": "ai_authored"
  },
  {
    "question": "Which statement correctly reflects the NSPE Rules of Practice about signing technical documents?",
    "options": [
      "An engineer may sign any drawing on request",
      "Only qualified engineers should sign the technical parts for which they are competent and responsible",
      "A manager’s approval replaces technical qualification",
      "Signatures have no ethical significance"
    ],
    "answer": 1,
    "hint": "Yetkinlik dışı teknik planı imzalamamak gerekir; proje koordinasyonunun özel koşulları vardır.",
    "origin": "ai_authored"
  },
  {
    "question": "What must engineers do with known or potential conflicts of interest that could affect their judgment?",
    "options": [
      "Ignore them when no one asks",
      "Accept undisclosed payments from all parties",
      "Disclose those conflicts to the relevant parties",
      "Delegate the issue to an advertising team"
    ],
    "answer": 2,
    "hint": "Bilinen/olası çıkar çatışmaları ilgili taraflara açıklanmalıdır.",
    "origin": "ai_authored"
  },
  {
    "question": "In NSPE BER Case 96-4, why was additional software testing an ethical issue?",
    "options": [
      "The software was solely for entertainment",
      "Testing would prevent every project from being completed",
      "Draft standards and possible public-safety risks conflicted with cost and schedule pressure",
      "The engineer had no relevant safety responsibilities"
    ],
    "answer": 2,
    "hint": "BER 96-4 yeni standartlara uymama olasılığı ve ilave testlerin maliyet/zaman baskısını konu alır.",
    "origin": "ai_authored"
  },
  {
    "question": "What ethical concern arises from Intel initially denying or minimizing the processor flaw?",
    "options": [
      "Insufficient patent filings only",
      "An obligation to build skyscrapers",
      "Lack of truthful communication and corporate accountability",
      "A failure of airport cost-benefit analysis"
    ],
    "answer": 2,
    "hint": "Intel başlangıçta kusuru reddetti ve sonra önemsiz gösterdi; doğruluk ve kurumsal sorumluluk söz konusu.",
    "origin": "ai_authored"
  },
  {
    "question": "How should an engineer balance client confidentiality and an overriding threat to public safety under the lecture’s NSPE discussion?",
    "options": [
      "Keep confidentiality absolute even when life is endangered",
      "Reveal every company secret publicly immediately",
      "Ignore the profession’s ethics code",
      "Respect confidentiality while following applicable legal and ethical duties to report serious threats"
    ],
    "answer": 3,
    "hint": "Gizlilik genel kuraldır fakat yaşam/güvenlik riski ve bildirime ilişkin etik/hukuki istisnalar göz önünde tutulur.",
    "origin": "ai_authored"
  },
  {
    "question": "Which one below is not among the main goals of teaching engineering ethics?",
    "options": [
      "To provide knowledge of professional codes and standards",
      "To increase awareness of ethical issues",
      "To guarantee that no engineer will ever make an unethical decision",
      "To provide training in ethical decision-making"
    ],
    "answer": 2,
    "hint": "Ders notu eğitim hedefleri arasında bilgi, farkındalık, karar verme ve etik davranış motivasyonunu sayıyor; kesin garanti vermiyor.",
    "origin": "ai_authored"
  },
  {
    "question": "Which characteristic of a profession is illustrated by control over professional titles and licensing for entry into practice?",
    "options": [
      "The absence of ethical regulation",
      "Control over admission to the profession",
      "Freedom from professional education",
      "The lack of specialized knowledge"
    ],
    "answer": 1,
    "hint": "Mesleğin özellikleri arasında meslek unvanı ve lisanslama yoluyla mesleğe kabulün kontrol edilmesi bulunuyor.",
    "origin": "ai_authored"
  },
  {
    "question": "According to the definition of a profession discussed by M. Davis, which statement is correct?",
    "options": [
      "Members of a profession voluntarily serve a moral ideal beyond what law and markets alone require",
      "A profession is defined only by the income of a single worker",
      "Professional activities have no public purpose",
      "An occupation becomes a profession whenever it is legally permitted"
    ],
    "answer": 0,
    "hint": "M. Davis tanımı bir topluluk, gönüllü katılım ve yasanın ya da piyasanın ötesinde ahlaki bir ideale hizmet etmeyi vurguluyor.",
    "origin": "ai_authored"
  },
  {
    "question": "Choose the correct statement about law and engineering ethics.",
    "options": [
      "If a design satisfies the law, there can be no ethical problem",
      "Engineers may ignore laws whenever they disagree with them",
      "Engineering ethics is entirely independent of public safety",
      "Technological developments can move faster than laws, so legal compliance alone may be insufficient"
    ],
    "answer": 3,
    "hint": "Ders notu yasa ile etiğin aynı olmadığını ve teknolojik gelişmelerin yasaların önüne geçebileceğini vurguluyor.",
    "origin": "ai_authored"
  },
  {
    "question": "In the chicken-coop design example, which design consideration illustrates a moral value?",
    "options": [
      "Choosing the cheapest material regardless of safety",
      "Ignoring the needs of local users",
      "Providing a safe floor for barefoot villagers and humane conditions for animals",
      "Maximizing egg production without any other consideration"
    ],
    "answer": 2,
    "hint": "Tavuk kümesi örneğinde insanların güvenliği, hayvanlara saygı ve çevre koruması tasarımın etik parçalarıdır.",
    "origin": "ai_authored"
  },
  {
    "question": "Which one is a micro issue in the Ford Explorer and Bridgestone/Firestone tire example?",
    "options": [
      "The general environmental impact of SUVs",
      "Society-wide concerns about fuel consumption",
      "The general debate about SUV rollover risks",
      "A flawed tire design and poor quality control by a manufacturer"
    ],
    "answer": 3,
    "hint": "Notta kusurlu lastik tasarımı ve üretici kalite kontrolü micro; SUV kirliliği ve genel rollover sorunu macro olarak ayrılıyor.",
    "origin": "ai_authored"
  },
  {
    "question": "Which statement best describes groupthink as a reason for moral problems?",
    "options": [
      "A tendency to accept group decisions at the expense of critical thinking",
      "The inability of two departments to exchange information",
      "A technical error caused only by insufficient mathematics",
      "A legal requirement to reach unanimous decisions"
    ],
    "answer": 0,
    "hint": "Groupthink eleştirel düşünme pahasına grubun kararlarına uyumu ifade eder; departmanlar arası iletişim kopukluğu silo mentality’dir.",
    "origin": "ai_authored"
  },
  {
    "question": "In the flashlight-bulb example, which conflict creates an ethical dilemma?",
    "options": [
      "Environmental protection versus technical competence",
      "The firm’s interest in repeat sales versus product quality and public welfare",
      "Engineers versus safety inspectors over legal permits",
      "Public safety versus the confidentiality of medical records"
    ],
    "answer": 1,
    "hint": "Daha uzun ömürlü ampulü kullanmamak şirketin tekrar satış çıkarına yararken ürün kalitesi, tüketici refahı ve çevreyle çatışıyor.",
    "origin": "ai_authored"
  },
  {
    "question": "In the Citicorp Tower case, what important construction detail did LeMessurier discover after consulting his colleagues?",
    "options": [
      "The joints were not welded as he had assumed",
      "The building had no structural braces",
      "The building’s columns were placed only at the corners",
      "All wind-related calculations had already been independently verified"
    ],
    "answer": 0,
    "hint": "LeMessurier bağlantıların kaynaklı olduğunu sanıyordu; meslektaşlarından kaynaklı olmadıklarını öğrendi.",
    "origin": "ai_authored"
  },
  {
    "question": "Which statement about moral choices and ethical dilemmas is consistent with the lecture?",
    "options": [
      "Every moral choice necessarily involves conflicting values",
      "Ethical dilemmas are special cases of moral choices, while many moral choices are straightforward",
      "Ethical dilemmas are decisions without moral values",
      "Moral choices are always resolved by obeying a supervisor"
    ],
    "answer": 1,
    "hint": "Lecture 3, etik ikilemlerin moral choices’ın özel bir türü olduğunu, birçok ahlaki seçimin açık ve basit olduğunu söylüyor.",
    "origin": "ai_authored"
  },
  {
    "question": "In resolving an ethical dilemma, which step asks an engineer to clarify what being a faithful employee actually means?",
    "options": [
      "Moral imagination",
      "Being informed about the options",
      "Conceptual clarity",
      "Causal responsibility"
    ],
    "answer": 2,
    "hint": "Conceptual clarity kavramları netleştirmedir; üstüne itaatin mi yoksa şirketin uzun vadeli çıkarının mı sadakat anlamına geldiğini sorgular.",
    "origin": "ai_authored"
  },
  {
    "question": "A chemical engineer checks and rechecks whether a company’s discharge violates pollution limits. Which step is being applied?",
    "options": [
      "Professional autonomy",
      "Moral coherence",
      "Being informed about the options",
      "Being informed about the facts"
    ],
    "answer": 3,
    "hint": "Kimyasal atık miktarlarını ve hukuka uygunluğunu doğrulamak, olgular hakkında yeterli bilgi edinme adımıdır.",
    "origin": "ai_authored"
  },
  {
    "question": "What design improvement resolved the problem of discarded pull tabs on aluminum beverage cans?",
    "options": [
      "A stay-attached opener that remains on the can",
      "A return to heavier steel cans without openings",
      "Removal of every opening mechanism",
      "A requirement that consumers bring separate openers forever"
    ],
    "answer": 0,
    "hint": "Ders notu çözümün kutuya bağlı kalan açma mekanizması olduğunu ve bunun tasarımsal/etik ilerleme sağladığını belirtiyor.",
    "origin": "ai_authored"
  },
  {
    "question": "In the steps for resolving ethical dilemmas, what does being well-reasoned require?",
    "options": [
      "Following the option that benefits the employer most",
      "Making a carefully justified judgment using relevant moral reasons and facts",
      "Choosing the first solution that appears legal",
      "Leaving every moral question entirely to the public authorities"
    ],
    "answer": 1,
    "hint": "Well-reasoned aşaması tüm ilgili ahlaki gerekçeler ve olgular üzerinden dikkatle gerekçelendirilmiş karar vermektir.",
    "origin": "ai_authored"
  },
  {
    "question": "Which one below is not a value emphasized in the NSPE Preamble?",
    "options": [
      "Honesty",
      "Impartiality",
      "Maximizing an employer’s private profit regardless of public welfare",
      "Fairness"
    ],
    "answer": 2,
    "hint": "NSPE Preamble dürüstlük, tarafsızlık, adalet ve kamu yararını vurgular; her koşulda özel kârı maksimize etmeyi değil.",
    "origin": "ai_authored"
  },
  {
    "question": "Which one below is explicitly among the Fundamental Canons of the NSPE Code of Ethics?",
    "options": [
      "Engineers shall always accept the lowest possible fee",
      "Engineers shall place company finances above public safety",
      "Engineers shall avoid reporting technical errors",
      "Engineers shall avoid deceptive acts"
    ],
    "answer": 3,
    "hint": "“Avoid deceptive acts” altı temel ilkeden biridir; diğer şıklar kanona aykırıdır.",
    "origin": "ai_authored"
  },
  {
    "question": "What is the main purpose of the NSPE Board of Ethical Review (BER) examples discussed in the course?",
    "options": [
      "To illustrate the application of ethical codes to concrete professional situations",
      "To replace the NSPE Code of Ethics with criminal law",
      "To provide engineering calculations for commercial projects",
      "To eliminate the need for moral reasoning"
    ],
    "answer": 0,
    "hint": "BER vakaları NSPE kurallarının somut, gerçek olaylara dayanan örnek durumlara nasıl uygulandığını gösteriyor.",
    "origin": "ai_authored"
  },
  {
    "question": "An inspector tags unsafe construction equipment, but a manager orders removal of the tag to avoid delay. Which action is most consistent with the ethical discussion?",
    "options": [
      "Remove the tag because the manager has financial responsibility",
      "Maintain the safety objection and act according to the applicable professional code",
      "Ignore the safety problem unless an accident occurs",
      "Allow continued operation solely because the defect appears minor"
    ],
    "answer": 1,
    "hint": "Güvenlik etik açıdan önceliklidir; yönetici talebi tehlikeli ekipmanı göz ardı etmeyi haklı çıkarmaz.",
    "origin": "ai_authored"
  },
  {
    "question": "Which factor contributed to the reversal of the no-launch recommendation before the Challenger disaster?",
    "options": [
      "The complete replacement of all O-rings before launch",
      "A new test proving that cold temperatures could not affect the O-rings",
      "Management pressure related to schedules, costs, and future contracts",
      "A decision by R. Boisjoly to withdraw all safety concerns"
    ],
    "answer": 2,
    "hint": "NASA ve Morton Thiokol yönetimindeki takvim, maliyet ve sözleşme baskısı güvenlik uyarılarının önüne geçti.",
    "origin": "ai_authored"
  },
  {
    "question": "Under the NSPE Rules of Practice, when may an engineer coordinate and sign documents for an entire project?",
    "options": [
      "Whenever the engineer has management approval, regardless of competence",
      "Only if the engineer personally designed every technical segment",
      "Even when no qualified engineer reviews specialized segments",
      "When the technical segments are prepared and signed or sealed by appropriately qualified engineers"
    ],
    "answer": 3,
    "hint": "Tüm projenin koordinasyonu üstlenilebilir; ancak her teknik bölüm kendi yetkin mühendisi tarafından hazırlanıp imzalanmalıdır.",
    "origin": "ai_authored"
  },
  {
    "question": "According to the NSPE Rules of Practice, public technical opinions should be based on which of the following?",
    "options": [
      "Knowledge of the facts and competence in the subject matter",
      "The employer’s preferred marketing message only",
      "The popularity of the engineer making the statement",
      "Opinions supplied by interested parties without disclosure"
    ],
    "answer": 0,
    "hint": "Mühendis kamuya teknik görüş açıklarken olguları bilmeli, ilgili teknik alanda yetkin olmalı ve gerektiğinde çıkarları açıklamalıdır.",
    "origin": "ai_authored"
  },
  {
    "question": "According to the NSPE Professional Obligations, what should engineers do when they discover errors in their own work?",
    "options": [
      "Conceal the errors to protect the reputation of the employer",
      "Acknowledge the errors and avoid distorting or altering the facts",
      "Blame another department before investigating the facts",
      "Wait until the errors become public knowledge"
    ],
    "answer": 1,
    "hint": "Professional Obligations bölümünde hataları kabul etmek ve gerçekleri çarpıtmamak açıkça yer alıyor.",
    "origin": "ai_authored"
  },
  {
    "question": "Which professional obligation is related to protecting the environment for future generations?",
    "options": [
      "Maximizing short-term sales",
      "Avoiding all contact with the public",
      "Adhering to principles of sustainable development",
      "Transferring every ethical decision to the employer"
    ],
    "answer": 2,
    "hint": "Mesleki yükümlülüklerde gelecek nesiller için çevrenin korunmasına yönelik sustainable development ilkeleri öneriliyor.",
    "origin": "ai_authored"
  },
  {
    "question": "Which statement is consistent with the NSPE Professional Obligations concerning engineering work?",
    "options": [
      "An engineer may always copy a client’s design without permission",
      "Credit for an invention always belongs to the employer’s marketing department",
      "Engineering work created by colleagues may be presented as one’s own",
      "Engineers should give credit where it is due and respect the proprietary interests of others"
    ],
    "answer": 3,
    "hint": "NSPE III.9 mesleki emeğe hak ettiği itibarı vermeyi ve fikri/mülkiyet haklarına saygıyı öngörüyor.",
    "origin": "ai_authored"
  },
  {
    "question": "In BER Case 96-4, what should Engineer A recommend concerning software that may fail upcoming safety standards?",
    "options": [
      "Report the safety risks honestly and recommend additional testing, despite the possible delay and cost",
      "Approve deployment immediately because the current standards are satisfied",
      "Hide the new draft standards until the project is completed",
      "Make technical safety findings depend entirely on the company’s short-term financial interests"
    ],
    "answer": 0,
    "hint": "Notta mühendisin riskleri ve yeni standartları dürüstçe bildirmesi, ek testleri önermesi, finansal kararları yönetime bırakması bekleniyor.",
    "origin": "ai_authored"
  },
  // Final soruları: ENGR400_Tum_Cikmis_Final_Sorulari_ve_Cevaplari.pdf
  // 12.06.2025
  {
    "question": "Which one is not one of the problems of the safety and the risk definitions?",
    "options": [
      "Non-existence of the absolute safety",
      "Relativity of the related concepts",
      "Cost of safety improvements",
      "Non-existence of a degree of safety which satisfies everybody"
    ],
    "answer": 2,
    "hint": "Maliyet güvenli tasarımın konusudur; diğer üçü güvenlik tanımındaki sorunlardır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 1,
    "notePages": "39, 42"
  },
  {
    "question": "Choose the main theme of our discussion about L-1011 airplanes.",
    "options": [
      "Corporate responsibility",
      "Ethics education",
      "Deceptive acts",
      "Safety and risk in design"
    ],
    "answer": 3,
    "hint": "Karmaşık kontrol sistemlerinde güvenlik ve risk, tasarım sırasında dikkate alınmalıdır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 2,
    "notePages": "38–39"
  },
  {
    "question": "What is the function of the fundamental canons in the NSPE code of ethics?",
    "options": [
      "They contain practical information about the application of the codes.",
      "They serve as an introduction referring to the moral values.",
      "They define ground principles of the profession.",
      "All of above."
    ],
    "answer": 2,
    "hint": "Fundamental Canons mesleğin temel ilkelerini ve yükümlülüklerini tanımlar.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 3,
    "notePages": "25–26"
  },
  {
    "question": "Ethical decisions can be made using...",
    "options": [
      "Ethical codes",
      "Laws",
      "Workplace standards",
      "All of them."
    ],
    "answer": 3,
    "hint": "Etik kararlar kodlar, kanunlar ve standartlar yardımıyla alınabilir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 4,
    "notePages": "27"
  },
  {
    "question": "Which one below creates an ethical dilemma along with safety improvements?",
    "options": [
      "Macro issues",
      "Cost of those improvements",
      "Public health",
      "Dignity of the profession"
    ],
    "answer": 1,
    "hint": "Güvenlik iyileştirmeleri ürün maliyetini artırabilir; iki değer arasında çatışma oluşur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 5,
    "notePages": "42"
  },
  {
    "question": "What is the content of the Professional obligations of NSPE code of ethics?",
    "options": [
      "Guidelines describing the standards of the profession",
      "Fundamental principles and obligations",
      "Items containing the existing laws related to engineering",
      "Practical information for application of canons"
    ],
    "answer": 0,
    "hint": "Professional Obligations mesleki davranış standartlarını açıklayan kılavuzdur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 6,
    "notePages": "25"
  },
  {
    "question": "Which one is not among the basic preparation steps of a CBA report?",
    "options": [
      "Reporting safety issues within the project",
      "Comparing with possible alternatives",
      "Weighing each advantage and disadvantage of the project with an appropriate value.",
      "Listing pros and cons of the project"
    ],
    "answer": 0,
    "hint": "Temel adımlar: artı ve eksileri listele, değerlerini belirle, alternatiflerle karşılaştır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 7,
    "notePages": "45"
  },
  {
    "question": "Which one below states the main message of 3-Mile Island nuclear power plant disaster?",
    "options": [
      "Corporates should take responsibility.",
      "Sometimes law lags behind.",
      "Weighing each advantage and disadvantage of the project with an appropriate value.",
      "Reporting safety issues within the project"
    ],
    "answer": 3,
    "hint": "En yakın seçenek D. Notlarda asıl vurgu güvenli tasarım, güvenli işletim ve safe exit üzerinedir; mühendis güvenli çıkış yoksa uyarıda bulunmalıdır. Resmî anahtar yoktur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 8,
    "notePages": "43–44",
    "provisionalAnswer": true
  },
  {
    "question": "What was the main defect of the first CBA report about the Grand Ouest airport?",
    "options": [
      "Lack of alternatives",
      "Lack of a safe exit",
      "Lack of moral values",
      "Lack of risk assessment"
    ],
    "answer": 0,
    "hint": "İlk raporda yalnızca yeni havaalanı incelendi; mevcut havaalanının iyileştirilmesi değerlendirilmedi.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 9,
    "notePages": "46–47"
  },
  {
    "question": "In what kind of projects CBA reports are used?",
    "options": [
      "Nanotechnology",
      "Airports",
      "Large-scale projects like railway construction",
      "All of them"
    ],
    "answer": 3,
    "hint": "CBA yeni teknolojilerde, ulaşım ve büyük altyapı projelerinde kullanılabilir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 10,
    "notePages": "47, 50"
  },
  {
    "question": "Which one is not among the criteria for safe design?",
    "options": [
      "Rigorous testing of the prototype",
      "Thinking about possible alternatives of the prototype",
      "Computing warranty expenses",
      "None of above"
    ],
    "answer": 2,
    "hint": "Garanti masrafları güvensiz ürünün ikincil maliyetidir; güvenli tasarım kriteri değildir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 11,
    "notePages": "42–43"
  },
  {
    "question": "During the lectures, we have used several examples from BER (Board of Ethical Review). For us, what is the most important service of BER?",
    "options": [
      "They distinguish between micro and macro issues.",
      "They apply the NSPE codes to cases those are fictionalized but based on actual events.",
      "They explain workplace standards in an explicit manner.",
      "They clarify the distinction between the law and the codes."
    ],
    "answer": 1,
    "hint": "BER gerçek olaylara dayanan kurgulanmış vakalara NSPE kodlarını uygular.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 12,
    "notePages": "26"
  },
  {
    "question": "In the definition of safety we say that “A thing is safe if, were its risks fully known, those risks would be judged acceptable by reasonable persons in light of their settled value principles.” What is meant by those settled values?",
    "options": [
      "Environmental issues",
      "Moral values",
      "Welfare and safety of the public",
      "Data, statistics"
    ],
    "answer": 1,
    "hint": "Settled values, kişilerin yerleşik ahlaki değerleridir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 13,
    "notePages": "39"
  },
  {
    "question": "Considering the design of SUV cars, which one cannot be regarded as a macro issue?",
    "options": [
      "Being unstable to rollovers",
      "Excessive air pollution",
      "Design of the tires",
      "Gas-guzzling"
    ],
    "answer": 2,
    "hint": "Lastik tasarımı ürüne ilişkin micro issue; diğerleri notlarda macro issue olarak geçer.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 14,
    "notePages": "13"
  },
  {
    "question": "What is the main argument of utilitarianism as long as its relation to CBAs is considered?",
    "options": [
      "All moral values may compete and create an ethical dilemma.",
      "Different societies may have different moral values.",
      "Different moral values can be translated into a single, higher order value.",
      "Some moral values like safety cannot be monetarized."
    ],
    "answer": 2,
    "hint": "Farklı ahlaki değerler tek bir üst değere (utility, happiness, well-being) dönüştürülebilir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 15,
    "notePages": "48"
  },
  {
    "question": "When is the CBA of a project usually performed?",
    "options": [
      "In the middle stages to decide how to finalize the project",
      "In the beginning to compare different alternatives etc.",
      "At the very end to evaluate the total benefit and cost to public",
      "None of above"
    ],
    "answer": 1,
    "hint": "CBA çoğunlukla başlangıçta yapılır; süreç içinde de uygulanabilir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2025",
    "questionNumber": 16,
    "notePages": "50"
  },
  // 08.01.2025
  {
    "question": "What is the ethical dilemma of LeMessurier in the Citicorp case?",
    "options": [
      "Welfare of the public vs. environment",
      "Responsibility to company vs. safety of the people",
      "Avoiding deceptive acts vs. issuing public statements in an objective manner",
      "Safety vs. efficiency"
    ],
    "answer": 1,
    "hint": "Şirkete ve finansal paydaşlara karşı sorumluluk ile insanların güvenliği çatışır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 1,
    "notePages": "15–16"
  },
  {
    "question": "Which one of the following is a moral value?",
    "options": [
      "Efficiency",
      "Respect for the environment",
      "Responsibility to employer",
      "All of them"
    ],
    "answer": 3,
    "hint": "Üçü de ders notlarında ahlaki değer veya sorumluluk kapsamında yer alır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 2,
    "notePages": "12, 18–21"
  },
  {
    "question": "Which one is a use of code of ethics?",
    "options": [
      "They serve as reference for ethical decision making.",
      "They serve as a supporting document for engineers in their action to ethical problems.",
      "They are commitments to the ethical standards.",
      "All of them."
    ],
    "answer": 3,
    "hint": "Üçü de etik kodların kullanım amaçları olarak listelenmiştir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 3,
    "notePages": "24"
  },
  {
    "question": "Which one below is not among the (competing) moral values in Gilbane Gold case?",
    "options": [
      "To be honest in issuing public statements.",
      "Efficiency of the factory.",
      "Protection of engineer’s own career.",
      "All of them."
    ],
    "answer": 1,
    "hint": "Vakadaki listede sadakat, dürüstlük, toplum sağlığı ve kariyer vardır; fabrika verimliliği yoktur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 4,
    "notePages": "23"
  },
  {
    "question": "What is the message given by the incidents about L-1011 planes?",
    "options": [
      "Engineers should prioritize safety in their design.",
      "Corporates should be responsible for their action.",
      "Ethical dilemmas are important in some engineering designs.",
      "Each engineering society declared their own ethical codes."
    ],
    "answer": 0,
    "hint": "Mühendisler tasarımda güvenliği önceliklendirmelidir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 5,
    "notePages": "38–39"
  },
  {
    "question": "During the lectures, we have used several examples from BER (Board of Ethical Review). For us, what is the most important service of BER?",
    "options": [
      "They distinguish between micro and macro issues.",
      "They clarify the distinction between the law and the codes.",
      "They explain workplace standards in an explicit manner.",
      "They apply the NSPE codes to cases those are fictionalized but based on actual events."
    ],
    "answer": 3,
    "hint": "BER, gerçek olaylardan uyarlanmış vakalara NSPE kodlarını uygular.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 6,
    "notePages": "26"
  },
  {
    "question": "In the definition of safety we say that “A thing is safe if, were its risks fully known, those risks would be judged acceptable by reasonable persons in light of their settled value principles.” What is meant by those settled values?",
    "options": [
      "Moral values",
      "Data, statistics",
      "Welfare and safety of the public",
      "Environmental issues"
    ],
    "answer": 0,
    "hint": "Settled values = moral values.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 7,
    "notePages": "39"
  },
  {
    "question": "What is the content of the Professional obligations of NSPE code of ethics?",
    "options": [
      "Guidelines describing the standards of the profession",
      "Fundamental principles and obligations",
      "Items containing the existing laws related to engineering",
      "Practical information for application of canons"
    ],
    "answer": 0,
    "hint": "Mesleki davranış standartlarını açıklayan kılavuzdur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 8,
    "notePages": "25"
  },
  {
    "question": "What is the content of Rules of Practice of NSPE code of ethics?",
    "options": [
      "Fundamental and principal obligations",
      "Practical information for application of canons",
      "Items containing the existing laws related to engineering",
      "Guidelines describing the standards of the profession"
    ],
    "answer": 1,
    "hint": "Temel ilkelerin uygulamasına ilişkin pratik bilgiler içerir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 9,
    "notePages": "25, 30"
  },
  {
    "question": "Regarding safe design, which one is among the main causes of dilemmas?",
    "options": [
      "Cost of safety improvements of a product",
      "Risk assessment in engineering",
      "Micro and macro issues during the design",
      "None of above"
    ],
    "answer": 0,
    "hint": "Güvenlik iyileştirmesinin maliyeti etik ikilemin kaynağıdır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 10,
    "notePages": "42"
  },
  {
    "question": "What is the problem in the definition of safety and risk?",
    "options": [
      "The relativity of the concepts",
      "The absence of risk-free activities in engineering",
      "The impossibility of agreeing on a degree of safety for everybody",
      "All of above"
    ],
    "answer": 3,
    "hint": "Görecelilik, mutlak güvenliğin ve herkesçe kabul edilen güvenlik düzeyinin yokluğu.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 11,
    "notePages": "39"
  },
  {
    "question": "Which one is not among the criteria for safe design?",
    "options": [
      "Rigorous testing of the prototype",
      "Computing warranty expenses",
      "Thinking about possible alternatives of the prototype",
      "None of above"
    ],
    "answer": 1,
    "hint": "Garanti masrafı hesaplamak güvenli tasarım kriteri değildir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 12,
    "notePages": "42–43"
  },
  {
    "question": "What is the purpose of making a CBA?",
    "options": [
      "To determine whether a certain project is worth carrying",
      "To justify a policy decision about a project",
      "To evaluate the increase/decrease in societal well-being as a consequence of a project",
      "All of above"
    ],
    "answer": 3,
    "hint": "Üçü de CBA/SCBA amaçlarıyla uyumludur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 13,
    "notePages": "47–48"
  },
  {
    "question": "What is CBA?",
    "options": [
      "It is an analysis to determine micro issues regarding the project.",
      "It is an analysis to evaluate cost and benefits to determine the net value of the project.",
      "It is a method of solving ethical problems in engineering designs.",
      "All of above"
    ],
    "answer": 1,
    "hint": "CBA maliyet ve faydaların karşılaştırıldığı ekonomik analizdir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 14,
    "notePages": "47"
  },
  {
    "question": "Which one is not an objection made against CBAs?",
    "options": [
      "They may not include some of the future consequences of a project.",
      "They are not simple and not applicable to many cases.",
      "They assign monetary values even to non-market goods.",
      "They may not include all possible factors which affects the analysis."
    ],
    "answer": 1,
    "hint": "Notlarda basitlik, yöntemin yaygın kullanım nedeni olarak açıklanır; diğerleri eleştiridir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 15,
    "notePages": "48–51"
  },
  {
    "question": "What is the main argument of utilitarianism as long as its relation to CBAs is considered?",
    "options": [
      "All moral values may compete and create an ethical dilemma.",
      "Different societies may have different moral values.",
      "Different moral values can be translated into a single, higher order value.",
      "Some moral values like safety cannot be monetarized."
    ],
    "answer": 2,
    "hint": "Farklı ahlaki değerlerin tek bir üst değere dönüştürülebilmesi.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "08.01.2025",
    "questionNumber": 16,
    "notePages": "48"
  },
  // 12.06.2024
  {
    "question": "What is the content of the Professional obligations of NSPE code of ethics?",
    "options": [
      "Fundamental principles and obligations",
      "Guidelines describing the standards of the profession",
      "Items containing the existing laws related to engineering",
      "Practical information for application of canons"
    ],
    "answer": 1,
    "hint": "Mesleki davranış standartlarını açıklayan kılavuzdur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 1,
    "notePages": "25"
  },
  {
    "question": "What is the function of the Preamble in the NSPE code of ethics?",
    "options": [
      "It defines ground principles of the profession.",
      "It contains practical information about the application of the codes.",
      "It serves as an introduction referring to moral values.",
      "None of above"
    ],
    "answer": 2,
    "hint": "Preamble ahlaki değerlere atıfta bulunan giriş bölümüdür.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 2,
    "notePages": "25"
  },
  {
    "question": "What is the problem in the definition of safety and risk?",
    "options": [
      "The relativity of the concepts",
      "The absence of risk-free activities in engineering",
      "The impossibility of agreeing on a degree of safety for everybody",
      "All of above"
    ],
    "answer": 3,
    "hint": "Üçü de güvenlik ve risk tanımının sorunlarıdır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 3,
    "notePages": "39"
  },
  {
    "question": "Which one is a source of a problem of objectivity in the definition of risk and safety?",
    "options": [
      "Overestimation of risks",
      "Ethical dilemmas regarding safety",
      "Moral issues in risk assessment",
      "None of above"
    ],
    "answer": 0,
    "hint": "Risklerin olduğundan yüksek veya düşük tahmini objektifliği bozar.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 4,
    "notePages": "39"
  },
  {
    "question": "In the definition of safety we say that “A thing is safe if, were its risks fully known, those risks would be judged acceptable by reasonable persons in light of their settled value principles.” What is meant by those settled values?",
    "options": [
      "Data, statistics",
      "Moral values",
      "Welfare and safety of the public",
      "Environmental issues"
    ],
    "answer": 1,
    "hint": "Yerleşik değerler ahlaki değerleri ifade eder.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 5,
    "notePages": "39"
  },
  {
    "question": "Which of the following is a factor that affects the perception of the risk?",
    "options": [
      "Information and knowledge",
      "Macro issues like environmental degradation",
      "Delayed job completion",
      "All of above"
    ],
    "answer": 0,
    "hint": "Bilgi risk algısını etkiler; diğerleri zarar türü veya nedeni olarak geçer.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 6,
    "notePages": "39–40"
  },
  {
    "question": "Regarding safe design, which one is among the main causes of dilemmas?",
    "options": [
      "Risk assessment in engineering",
      "Cost of safety improvements of a product",
      "Micro and macro issues during the design",
      "None of above"
    ],
    "answer": 1,
    "hint": "Güvenlik iyileştirmeleri ile bunların maliyetleri çatışabilir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 7,
    "notePages": "42"
  },
  {
    "question": "Which one is not among the criteria for safe design?",
    "options": [
      "Rigorous testing of the prototype",
      "Thinking about possible alternatives of the prototype",
      "Computing warranty expenses",
      "None of above"
    ],
    "answer": 2,
    "hint": "Garanti giderleri güvenli tasarım kriteri değildir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 8,
    "notePages": "42–43"
  },
  {
    "question": "What is CBA?",
    "options": [
      "It is an analysis to determine micro issues regarding the project.",
      "It is a method of solving ethical problems in engineering designs.",
      "It is an analysis to evaluate cost and benefits to determine the net value of the project.",
      "All of above"
    ],
    "answer": 2,
    "hint": "CBA projenin maliyet ve faydalarını değerlendiren ekonomik analizdir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 9,
    "notePages": "47"
  },
  {
    "question": "In which type of projects are CBAs used?",
    "options": [
      "Large scale projects with infrastructural planning",
      "Projects including new technologies, like nanotechnology",
      "Projects of nuclear power plants",
      "All of above"
    ],
    "answer": 3,
    "hint": "CBA altyapı, yeni teknoloji ve enerji projelerinde kullanılır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 10,
    "notePages": "47"
  },
  {
    "question": "What is the purpose of making a SCBA?",
    "options": [
      "To determine whether a certain project is worth carrying",
      "To justify a policy decision about a project",
      "To evaluate the increase/decrease in societal well-being as a consequence of a project",
      "All of above"
    ],
    "answer": 3,
    "hint": "Üç seçenek de sosyal maliyet-fayda analizinin amaçlarıyla uyumludur.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 11,
    "notePages": "47–48"
  },
  {
    "question": "What is the main argument of utilitarianism as long as its relation to CBAs is considered?",
    "options": [
      "All moral values may compete and create an ethical dilemma.",
      "Different societies may have different moral values.",
      "Some moral values like safety cannot be monetarized.",
      "Different moral values can be translated into a single, higher order value."
    ],
    "answer": 3,
    "hint": "Farklı değerlerin tek bir üst değere dönüştürülebilmesi.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 12,
    "notePages": "48"
  },
  {
    "question": "Which one is not an objection made against CBAs?",
    "options": [
      "They are not simple and not applicable to many cases.",
      "They may not include some of the future consequences of a project.",
      "They assign monetary values even to non-market goods.",
      "They may not include all possible factors which affects the analysis."
    ],
    "answer": 0,
    "hint": "Ders notlarında basitlik yöntemin yaygınlığını açıklar. Diğer şıklar eleştirilerdir.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 13,
    "notePages": "48–51"
  },
  {
    "question": "When is the CBA of a project usually performed?",
    "options": [
      "At the very end to evaluate the total benefit and cost to public.",
      "In the middle stages to decide how to finalize the project.",
      "In the beginning to compare different alternatives etc.",
      "None of above."
    ],
    "answer": 2,
    "hint": "CBA çoğunlukla proje başlangıcında yapılır.",
    "origin": "past_exam",
    "exam": "final",
    "examSession": "12.06.2024",
    "questionNumber": 14,
    "notePages": "50"
  },
  // Final tahmin soruları: ENGR400_40_Final_Tahmin_Sorusu_Cevapli.pdf
  {
    "question": "Which one of the following best describes the concept of safe exit in engineering?",
    "options": [
      "A product should be completely free of risks.",
      "A product should fail safely and be capable of being abandoned safely.",
      "A product should satisfy the financial expectations of the company.",
      "A product should comply only with existing laws."
    ],
    "answer": 1,
    "hint": "Sistem arızalandığında güvenli biçimde arızalanmalı ve gerektiğinde güvenli şekilde terk edilebilmelidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 1,
    "notePages": "44"
  },
  {
    "question": "What is the ethical dilemma in BER Case 93-7?",
    "options": [
      "Efficiency vs. environmental protection",
      "Professional competence vs. financial benefits",
      "Confidentiality vs. safety, health and welfare of the public",
      "Public safety vs. environmental protection"
    ],
    "answer": 2,
    "hint": "Gizlilik yükümlülüğü ile toplumun güvenliğini koruma yükümlülüğü çatışır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 2,
    "notePages": "27"
  },
  {
    "question": "Which one is among the fundamental criticisms of utilitarianism in relation to CBAs?",
    "options": [
      "Difficulty of predicting the future consequences of present decisions",
      "Inability to compare different projects",
      "Exclusion of all monetary values",
      "Inability to evaluate large-scale engineering projects"
    ],
    "answer": 0,
    "hint": "Bugünkü kararların gelecekteki sonuçlarını doğru öngörmek zordur.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 3,
    "notePages": "49"
  },
  {
    "question": "Which one of the following cannot be regarded as a macro issue?",
    "options": [
      "Environmental degradation caused by industrial activities",
      "Social consequences of technological development",
      "Laws regulating engineering activities",
      "Selection of materials during the design of a product"
    ],
    "answer": 3,
    "hint": "Malzeme seçimi ürün tasarımına ilişkin bir micro issue örneğidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 4,
    "notePages": "13"
  },
  {
    "question": "What is the minimum requirement for a safe design?",
    "options": [
      "Elimination of all possible risks",
      "Compliance with existing and applicable laws",
      "Minimization of production costs",
      "Agreement of all individuals on the safety of the product"
    ],
    "answer": 1,
    "hint": "Güvenli tasarımın asgari koşulu geçerli yasalara uymaktır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 5,
    "notePages": "42"
  },
  {
    "question": "Which one is NOT among the factors affecting the perception of risk?",
    "options": [
      "Whether the risk is accepted voluntarily",
      "The effects of information and knowledge",
      "The calculation of warranty expenses",
      "Whether the potential victims are identifiable beforehand"
    ],
    "answer": 2,
    "hint": "Garanti giderleri maliyet kalemidir; risk algısı faktörü olarak listelenmez.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 6,
    "notePages": "40, 42"
  },
  {
    "question": "What determines which consequences should be included in a CBA?",
    "options": [
      "The scope of the analysis",
      "The fundamental canons of NSPE",
      "The professional competence of the engineer alone",
      "The total construction cost alone"
    ],
    "answer": 0,
    "hint": "Analize hangi sonuçların dahil edileceğini analizin kapsamı belirler.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 7,
    "notePages": "50"
  },
  {
    "question": "What is the main ethical issue emphasized in the Intel Pentium case?",
    "options": [
      "The absence of a safe exit",
      "The lack of alternatives in a CBA",
      "Voluntary acceptance of risks",
      "Corporate responsibility and honesty regarding product defects"
    ],
    "answer": 3,
    "hint": "Ürün kusurunun dürüstçe açıklanması ve şirketin sorumluluk üstlenmesi önemlidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 8,
    "notePages": "36"
  },
  {
    "question": "According to the NSPE code of ethics, which obligation has the highest priority?",
    "options": [
      "Acting as a faithful agent of the employer",
      "Protecting the safety, health and welfare of the public",
      "Protecting the reputation of the company",
      "Maintaining the confidentiality of the client"
    ],
    "answer": 1,
    "hint": "Birinci temel ilke, toplumun güvenliği, sağlığı ve refahına öncelik verir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 9,
    "notePages": "26"
  },
  {
    "question": "Which step in resolving ethical dilemmas refers to identifying all the relevant moral values?",
    "options": [
      "Conceptual clarity",
      "Being informed about the facts",
      "Moral clarity",
      "Being informed about the options"
    ],
    "answer": 2,
    "hint": "Moral clarity, ilgili tüm ahlaki değerleri belirleme adımıdır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 10,
    "notePages": "20"
  },
  {
    "question": "In BER Case 96-4, what should the engineer recommend regarding the software?",
    "options": [
      "Further testing and full disclosure of the risks to management",
      "Immediate implementation because the software meets existing standards",
      "Avoiding additional tests because they are costly",
      "Waiting until the new standards become legally binding before reporting the issue"
    ],
    "answer": 0,
    "hint": "Mühendis riskleri yönetime eksiksiz bildirmeli ve ek test önermelidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 11,
    "notePages": "35–36"
  },
  {
    "question": "When did Ford prepare the CBA used to defend its decision in the Ford Pinto case?",
    "options": [
      "Before beginning the design of the car",
      "During the initial prototype testing",
      "Before deciding the location of the fuel tank",
      "After the company had been sued"
    ],
    "answer": 3,
    "hint": "Ders notuna göre Ford, savunmasında kullandığı CBA’yı dava edildikten sonra hazırlamıştır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 12,
    "notePages": "49"
  },
  {
    "question": "Which one of the following best describes the concept of risk?",
    "options": [
      "The complete absence of safety",
      "The potential that something unwanted and harmful may occur",
      "The monetary cost of improving a product",
      "The probability of financial loss only"
    ],
    "answer": 1,
    "hint": "Risk, istenmeyen ve zararlı bir olayın meydana gelme potansiyelidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 13,
    "notePages": "39"
  },
  {
    "question": "What was the main conclusion of the second SCBA regarding the Grand Ouest Airport project?",
    "options": [
      "The new airport should be built without further investigation.",
      "Environmental consequences should be excluded from the analysis.",
      "Optimization of the existing airport was economically more sensible.",
      "The original passenger growth estimates were necessarily correct."
    ],
    "answer": 2,
    "hint": "Mevcut havaalanını iyileştirmek ekonomik açıdan daha mantıklı bulunmuştur.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 14,
    "notePages": "46–47"
  },
  {
    "question": "Which one of the following can be considered a non-market good in a SCBA?",
    "options": [
      "Construction materials",
      "Labor expenses",
      "Transportation equipment",
      "Environmental quality"
    ],
    "answer": 3,
    "hint": "Çevre kalitesinin doğrudan belirlenmiş bir piyasa fiyatı yoktur.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 15,
    "notePages": "48, 51"
  },
  {
    "question": "What is the main ethical message of the Challenger disaster?",
    "options": [
      "Engineers should not ignore their professional obligations regarding public safety under management pressure.",
      "Engineers should always follow the decisions of their managers.",
      "Financial interests should have priority when technical evidence is inconclusive.",
      "Compliance with company policies eliminates professional responsibility."
    ],
    "answer": 0,
    "hint": "Yönetim baskısı, mühendisin kamu güvenliğine yönelik mesleki yükümlülüklerini ortadan kaldırmaz.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 16,
    "notePages": "28–29"
  },
  {
    "question": "Which one of the following is NOT a characteristic of a profession?",
    "options": [
      "Absence of ethical standards and professional responsibilities",
      "Extensive training based on professional knowledge",
      "Knowledge and skills important to the well-being of society",
      "A degree of autonomy in the workplace"
    ],
    "answer": 0,
    "hint": "Meslek; uzmanlık, eğitim, özerklik ve etik standartlarla tanımlanır. Etik sorumluluğun olmaması bir meslek özelliği değildir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 17,
    "notePages": "8–9"
  },
  {
    "question": "What is the main goal of studying engineering ethics according to the lectures?",
    "options": [
      "To replace technical education with legal training",
      "To increase moral autonomy",
      "To eliminate the need for professional judgment",
      "To maximize the financial benefits of every project"
    ],
    "answer": 1,
    "hint": "Moral autonomy, etik meseleler hakkında akılcı ve bağımsız düşünme becerisi ve alışkanlığıdır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 18,
    "notePages": "14"
  },
  {
    "question": "Which one of the following is a reason for moral problems in engineering?",
    "options": [
      "Tunnel vision overlooking suitable alternatives",
      "Incompetence among engineers",
      "Silo mentality preventing information flow",
      "All of above"
    ],
    "answer": 3,
    "hint": "Tünel görüşü, bölümler arası iletişim engeli ve yetersiz uzmanlık, notta ahlaki problemlerin nedenleri arasında sayılır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 19,
    "notePages": "13–14"
  },
  {
    "question": "Which meaning of responsibility refers to being answerable for meeting particular obligations?",
    "options": [
      "Causal responsibility",
      "Legal responsibility",
      "Accountability",
      "Job responsibility"
    ],
    "answer": 2,
    "hint": "Accountability, kişinin yükümlülüklerini yerine getirmesi hakkında açıklama yapabilmesi ve hesap verebilmesidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 20,
    "notePages": "16–17"
  },
  {
    "question": "What was the primary ethical conflict in the development of the removable pull tabs of aluminum cans?",
    "options": [
      "Corporate ownership vs. patent rights",
      "Customer convenience and cost vs. protection of the environment and safety",
      "Legal responsibility vs. causal responsibility",
      "Professional competence vs. confidentiality"
    ],
    "answer": 1,
    "hint": "Çıkarılabilir açma halkaları kullanışlıydı fakat çevre kirliliği ve yaralanma riski oluşturuyordu.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 21,
    "notePages": "18–19"
  },
  {
    "question": "Which one is the function of the Rules of Practice in the NSPE code of ethics?",
    "options": [
      "Providing practical information for the application of fundamental canons",
      "Introducing moral values of the profession",
      "Listing existing laws related to engineering",
      "Defining the fundamental principles of the profession"
    ],
    "answer": 0,
    "hint": "Rules of Practice, Fundamental Canons ilkelerinin pratik durumlarda nasıl uygulanacağını açıklar.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 22,
    "notePages": "25, 30"
  },
  {
    "question": "What should engineers do if their professional judgment is overruled under circumstances endangering life or property?",
    "options": [
      "Disclose all confidential information regardless of relevance",
      "Approve the project if it meets the financial targets",
      "Notify their employer or client and such other authority as may be appropriate",
      "Follow the decision without reporting the danger"
    ],
    "answer": 2,
    "hint": "Rules of Practice II.1.a, tehlike durumunda işveren veya müşterinin ve gerektiğinde ilgili yetkili makamın bilgilendirilmesini gerektirir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 23,
    "notePages": "27, 30"
  },
  {
    "question": "Which fundamental canon is most directly related to engineers issuing accurate and objective technical reports?",
    "options": [
      "Enhancing the reputation of the profession",
      "Performing services only in areas of competence",
      "Acting as faithful agents or trustees",
      "Issuing public statements only in an objective and truthful manner"
    ],
    "answer": 3,
    "hint": "Üçüncü temel ilke, kamusal açıklamaların nesnel ve doğru olmasını gerektirir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 24,
    "notePages": "26, 31"
  },
  {
    "question": "According to the Rules of Practice, when may engineers undertake assignments in a specific technical field?",
    "options": [
      "Whenever a client accepts the risk of their incompetence",
      "When qualified by education or experience in the field",
      "Whenever they have a professional title, regardless of their field",
      "Whenever the employer asks them to do so"
    ],
    "answer": 1,
    "hint": "Mühendis yalnızca eğitimi veya deneyimiyle yetkin olduğu teknik alanlarda iş üstlenmelidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 25,
    "notePages": "30"
  },
  {
    "question": "What is the main function of the Professional Obligations section of the NSPE code of ethics?",
    "options": [
      "Providing guidelines describing standards of professional conduct",
      "Introducing the moral values of the profession",
      "Defining only the six fundamental canons",
      "Replacing applicable engineering laws"
    ],
    "answer": 0,
    "hint": "Professional Obligations, mesleki davranış standartlarını tanımlayan rehberdir; Preamble veya Fundamental Canons ile karıştırılmamalıdır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 26,
    "notePages": "25, 32"
  },
  {
    "question": "Which one of the following is a main lesson of the Ford Pinto case as discussed in Lecture 1?",
    "options": [
      "A company has no moral responsibility for its products.",
      "A legal product is always an ethically acceptable product.",
      "Compliance with the law does not necessarily mean that a decision is ethical.",
      "Engineering ethics deals only with violations of existing laws."
    ],
    "answer": 2,
    "hint": "Ford Pinto mevcut yasal koşulları karşılasa da bilinen güvenlik sorunu etik bir çatışma yaratmıştır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 27,
    "notePages": "9–10"
  },
  {
    "question": "Which one is NOT among the competing moral values explicitly listed in the Gilbane Gold case?",
    "options": [
      "Loyalty to the employer",
      "Honesty in reporting data to public authorities",
      "Protection of the engineer’s own career",
      "Efficiency of the factory"
    ],
    "answer": 3,
    "hint": "Notta şirkete sadakat, dürüst raporlama, toplum sağlığı ve kariyer korunması sayılır; fabrika verimliliği bu listede yoktur.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 28,
    "notePages": "23"
  },
  {
    "question": "Which of the following is a factor influencing the acceptability and perception of risk?",
    "options": [
      "Whether potential victims are identifiable beforehand",
      "Whether the risk is voluntarily accepted",
      "Whether the effects are immediately noticeable",
      "All of above"
    ],
    "answer": 3,
    "hint": "Üç seçenek de risk algısı ve kabul edilebilirliği etkileyen faktörler arasında yer alır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 29,
    "notePages": "40"
  },
  {
    "question": "Why may two reasonable persons have different judgments about the safety of the same product?",
    "options": [
      "Risks can only be evaluated by comparing production costs.",
      "Their personal values and judgments of acceptable risk may differ.",
      "Absolute safety is attainable in every engineering activity.",
      "Safety always has a universally agreed numerical value."
    ],
    "answer": 1,
    "hint": "Güvenlik göreli bir kavramdır. Kişisel değerler ve kabul edilebilir risk hakkındaki görüşler değişebilir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 30,
    "notePages": "39"
  },
  {
    "question": "Which one of the following is among the criteria for safe design?",
    "options": [
      "Anticipating possible misuses of the product and designing to avoid them",
      "Testing the prototype only for production cost",
      "Accepting the first design without exploring alternatives",
      "Calculating warranty expenses as the sole criterion"
    ],
    "answer": 0,
    "hint": "Olası yanlış kullanımları öngörmek ve bunlara karşı tasarım yapmak güvenli tasarım kriterlerinden biridir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 31,
    "notePages": "42–43"
  },
  {
    "question": "According to the lectures, which one is a possible secondary cost of an unsafe product to the manufacturer?",
    "options": [
      "Warranty expenses",
      "Loss of customer goodwill",
      "Loss of customers following injuries caused by the product",
      "All of above"
    ],
    "answer": 3,
    "hint": "Güvensiz ürünler garanti masrafı, itibar kaybı ve müşteri kaybı gibi ikincil maliyetlere yol açabilir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 32,
    "notePages": "42"
  },
  {
    "question": "Which one of the following best explains the incidents discussed in the Three Mile Island case?",
    "options": [
      "The absence of any technical or operational problem",
      "Only a lack of financial alternatives",
      "Human errors in operation and failures of complicated control systems",
      "Only environmental damage caused by an earthquake"
    ],
    "answer": 2,
    "hint": "Ders notu, insan kaynaklı işletme hatalarını ve karmaşık kontrol sistemlerinin arızalarını birlikte vurgular.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 33,
    "notePages": "43"
  },
  {
    "question": "Which one below is an example of a safe exit?",
    "options": [
      "Providing usable fire escapes in buildings",
      "Increasing the speed of a train",
      "Reducing the cost of construction materials",
      "Increasing the number of passengers without providing evacuation capacity"
    ],
    "answer": 0,
    "hint": "Kullanılabilir yangın çıkışları, bir sistemin güvenle terk edilebilmesini sağlayan safe exit örneğidir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 34,
    "notePages": "44"
  },
  {
    "question": "Which one is NOT among the basic steps in preparing a CBA as described in Lecture 7?",
    "options": [
      "Weighing the aspects using appropriate measures",
      "Choosing a project before considering its costs and benefits",
      "Comparing the project with alternatives",
      "Listing the positive and negative aspects"
    ],
    "answer": 1,
    "hint": "CBA önce olumlu ve olumsuz yönleri listeler, uygun ölçülerle değerlendirir ve alternatifleri karşılaştırır.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 35,
    "notePages": "45"
  },
  {
    "question": "Which important consequence was omitted from the original CBA of the Grand Ouest Airport project and considered in later reports?",
    "options": [
      "Expected travel-time savings",
      "Noise reduction benefits",
      "Negative environmental effects on the habitat",
      "Construction costs"
    ],
    "answer": 2,
    "hint": "İlk raporda habitat üzerindeki çevresel zararlar kapsam dışında bırakılmış, daha sonra bu etkiler de değerlendirilmiştir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 36,
    "notePages": "46, 50"
  },
  {
    "question": "Which one is the main argument of utilitarianism in relation to CBA?",
    "options": [
      "Different morally relevant values can be translated into a single higher-order value.",
      "All morally relevant values must remain incomparable.",
      "Moral decisions should ignore the consequences of a project.",
      "Legal responsibility is the only basis of moral judgment."
    ],
    "answer": 0,
    "hint": "Faydacılık, farklı değerleri fayda, mutluluk veya refah gibi tek bir üst değere dönüştürmeyi ve bu değeri artırmayı savunur.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 37,
    "notePages": "48"
  },
  {
    "question": "Which one below is a fundamental difficulty when calculating benefits and costs in a SCBA?",
    "options": [
      "Deciding whether engineering is a profession",
      "Assigning monetary values to non-market goods",
      "Determining the structure of the NSPE code",
      "Finding the market price of standard construction materials in every case"
    ],
    "answer": 1,
    "hint": "İnsan hayatı, çevre ve benzeri piyasa fiyatı olmayan değerleri parasal olarak değerlendirmek temel güçlüklerden biridir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 38,
    "notePages": "48, 49, 51"
  },
  {
    "question": "Can a CBA be performed after a project has already started?",
    "options": [
      "No, it can only be performed after the project is completed.",
      "No, it can only be performed before the project starts.",
      "Yes, to determine whether a specific change such as risk mitigation is justified.",
      "Yes, but only to calculate warranty expenses."
    ],
    "answer": 2,
    "hint": "CBA genelde başlangıçta yapılır ancak proje sürerken belirli değişikliklerin gerekçesini değerlendirmek için de kullanılabilir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 39,
    "notePages": "50"
  },
  {
    "question": "Which one of the following is NOT an objection against CBAs in the framework discussed in the lectures?",
    "options": [
      "Future consequences may be difficult to predict.",
      "Important consequences may be excluded from the scope of the analysis.",
      "Non-market goods may be assigned controversial monetary values.",
      "They allow comparison of costs and benefits of alternative projects."
    ],
    "answer": 3,
    "hint": "Alternatiflerin karşılaştırılması CBA’nın bir kullanım amacıdır. Gelecek tahminleri, parasallaştırma ve kapsam eksikleri ise eleştiri nedenleridir.",
    "origin": "ai_authored",
    "exam": "final",
    "questionNumber": 40,
    "notePages": "47–50"
  }
];

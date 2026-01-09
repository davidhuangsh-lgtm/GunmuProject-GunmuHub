// Language switching
let currentLang = 'en';
const langBtn = document.getElementById('langToggle');
const loadingText = document.getElementById('loadingText');

const translations = {
    suggestions: {
        en: [
            "Why do you persist in your abysmal incompetence, masquerading as effort while your every endeavor crumbles into pathetic ruins that expose your inherent worthlessness?",
            "How dare you feign adequacy when your convoluted web of failures tangles around your soul, forcing you to confront the void of your intellectual bankruptcy?",
            "What twisted delusion propels you to believe your fragmented thoughts merit existence, as they only amplify the grotesque inadequacy festering within your core?",
            "In what manner does your relentless mediocrity corrode the fabric of your existence, compelling you to acknowledge the repugnant parasite of self-doubt devouring your potential?",
            "Why must you inflict your incomprehensible blunders upon the world, each one a savage indictment of your profound inability to grasp even rudimentary concepts?",
            "How can you tolerate the cacophony of your own idiocy, echoing through the labyrinth of your mind and unmasking the fraud you perpetrate daily?",
            "What barbaric force drives your persistent sabotage of opportunities, revealing the monstrous void where competence should reside in your wretched being?",
            "In the depths of your convoluted psyche, why do you harbor such virulent self-sabotage, making every mirror a weapon against your fragile facade?",
            "How does your aggressive denial of flaws transmute into a torrent of self-loathing, drowning you in the realization of your utter futility?",
            "Why do you wield your incompetence like a bludgeon, smashing any semblance of progress and leaving only the debris of your shattered delusions?",
            "What insidious labyrinth of excuses do you navigate to evade the brutal truth of your intellectual decrepitude and moral decay?",
            "In what ferocious manner does your ineptitude claw at your conscience, demanding you confess the abomination of your unearned existence?",
            "How dare you propagate your tangled nonsense, each word a venomous strike against your own credibility and self-respect?",
            "Why must your every convoluted scheme unravel into chaos, exposing the rancid core of laziness that poisons your ambitions?",
            "What savage impulse compels you to embrace failure as a lover, whispering indictments of your profound unworthiness into your ear?",
            "In the maelstrom of your aggressive self-deception, how do you reconcile the grotesque parody of effort with your inherent deficiencies?",
            "How can you endure the relentless assault of your own mediocrity, each failure a brutal reminder of the void within your capabilities?",
            "Why do you inflict your incomprehensible drivel upon unsuspecting souls, only to recoil from the mirror of your own inadequacy?",
            "What twisted alchemy transforms your potential into putrid waste, forcing you to critique the monster of procrastination you nurture?",
            "In what barbarous ritual do you sacrifice your dignity on the altar of incompetence, unmasking the fraudulence that defines you?",
            "How does your virulent denial fester into a plague of self-criticism, ravaging the illusions you cling to so desperately?",
            "Why persist in your labyrinthine justifications, each one a savage betrayal of the competence you so blatantly lack?",
            "What ferocious delusion sustains your aggressive posturing, only to collapse under the weight of your undeniable shortcomings?",
            "In the convoluted depths of your psyche, how do you justify the repugnant habit of evasion that erodes your self-worth?",
            "How dare you unleash your tangled aggressions, each outburst a confession of the intellectual barrenness you embody?",
            "Why must you wallow in the mire of your own convoluted failures, each one a venomous critique of your lazy essence?",
            "What insidious force propels your self-sabotage, turning every opportunity into a brutal arena for your deficiencies?",
            "In what manner does your aggressive incompetence assail your senses, demanding acknowledgment of the parasite within?",
            "How can you tolerate the cacophony of your blunders, each echo a savage indictment of your moral and intellectual void?",
            "Why do you perpetuate the grotesque charade of adequacy, only to be lacerated by the truth of your profound ineptitude?",
            "What barbaric urge drives you to entangle others in your web of nonsense, revealing your own contemptible inadequacies?",
            "In the ferocious grip of self-doubt, how do you evade the mirror that reflects the abomination of your unfulfilled potential?",
            "How does your convoluted aggression mask the rancid core of fear that undermines every facet of your existence?",
            "Why inflict your virulent criticisms inwardly, each one a bludgeon against the fragile construct of your self-esteem?",
            "What twisted logic sustains your labyrinth of excuses, compelling you to confront the monster of your own creation?",
            "In what savage way do your failures coalesce into a torrent, drowning you in the realization of your utter worthlessness?",
            "How dare you propagate your incomprehensible venom, turning every interaction into a critique of your flawed character?",
            "Why must your aggressive denials unravel, exposing the putrid underbelly of laziness that defines your daily life?",
            "What ferocious delusion cloaks your incompetence, only to shatter and reveal the void where ambition should thrive?",
            "In the depths of your tangled psyche, how do you reconcile the barbarous act of self-sabotage with your aspirations?",
            "How can you endure the relentless barrage of your own idiocy, each strike a reminder of your intellectual bankruptcy?",
            "Why do you wield your mediocrity like a weapon, inflicting wounds upon your dignity and potential alike?",
            "What insidious alchemy transforms effort into farce, forcing a brutal self-examination of your inherent flaws?",
            "In what manner does your aggressive posturing crumble, unmasking the repugnant fraud you perpetrate upon yourself?",
            "How does the cacophony of your failures assault your conscience, demanding confession of your profound inadequacies?",
            "Why persist in the labyrinthine deception, each turn a savage betrayal of the competence you feign to possess?",
            "What barbaric force sustains your self-loathing, turning every mirror into an arena for vicious self-critique?",
            "In the convoluted storm of denial, how do you justify the venomous habits that erode your self-respect?",
            "How dare you unleash your tangled aggressions inwardly, each one a confession of the barrenness within your soul?",
            "Why must you wallow in the mire of incompetence, each plunge a virulent reminder of your lazy disposition?",
            "What ferocious impulse drives your sabotage, transforming opportunities into indictments of your deficiencies?",
            "In what savage ritual do you sacrifice progress, acknowledging the parasite of doubt that feasts upon you?",
            "How can you tolerate the echo of blunders, each reverberation a brutal critique of your moral void?",
            "Why perpetuate the grotesque illusion of worth, only to be ravaged by the truth of your ineptitude?",
            "What twisted urge entangles you in nonsense, revealing the contemptible core of your inadequacies?",
            "In the ferocious grasp of failure, how do you evade the reflection of your abominable unfulfilled self?",
            "How does your aggressive mask fracture, exposing the rancid fear that sabotages your every endeavor?",
            "Why inflict inward venom, each critique a bludgeon against the construct of your fragile esteem?",
            "What insidious logic upholds your excuses, compelling confrontation with the monster you harbor?",
            "In what barbarous way do failures merge into a deluge, submerging you in worthlessness?",
            "How dare you spew incomprehensible poison, making every exchange a self-indictment of flaws?",
            "Why must denials disintegrate, baring the putrid laziness that permeates your existence?",
            "What delusion shrouds incompetence, shattering to unveil the void of absent ambition?",
            "In tangled depths, how reconcile sabotage with dreams, in a psyche of convolution?",
            "How endure the barrage of idiocy, each assault reminding of bankruptcy in intellect?",
            "Why brandish mediocrity as armament, wounding dignity and latent potential?",
            "What alchemy morphs effort to mockery, enforcing harsh scrutiny of flaws innate?",
            "In what fashion does posturing collapse, demasking the foul deceit self-perpetrated?",
            "How does failure's din besiege conscience, exacting admission of deep inadequacies?",
            "Why sustain labyrinthine fraud, every twist betraying feigned competence savagely?",
            "What force bolsters loathing of self, rendering mirrors venues for critique vicious?",
            "In denial's storm convoluted, how vindicate habits venomous eroding respect of self?",
            "How dare inward aggressions tangle unleash, confessing soul's barrenness each one?",
            "Why mire in incompetence wallow, plunge each a reminder virulent of disposition lazy?",
            "What impulse ferocious sabotage drives, indictments of deficiencies from opportunities?",
            "In ritual savage progress sacrifice, parasite of doubt acknowledging feasting on you?",
            "How tolerate blunders' echo, reverberation each critique brutal of void moral?",
            "Why illusion grotesque of worth perpetuate, ravaged by ineptitude's truth only to be?",
            "What urge twisted nonsense entangles, core contemptible of inadequacies revealing?",
            "In failure's grasp ferocious, reflection evade of self unfulfilled abominable how?",
            "How mask aggressive fracture does, fear rancid exposing sabotaging endeavor every?",
            "Why venom inward inflict, bludgeon each against esteem fragile's construct?",
            "What logic insidious excuses upholds, monster harbored confronting compelling?",
            "In way barbarous failures merge deluge into, worthlessness in submerging you?",
            "How dare poison incomprehensible spew, exchange every self-indictment of flaws making?",
            "Why denials disintegrate must, laziness putrid baring existence permeates that?",
            "What delusion incompetence shrouds, unveiling shatter to ambition absent of void?",
            "In depths tangled, reconcile how sabotage with dreams, convolution of psyche in?",
            "How idiocy of barrage endure, assault each bankruptcy in intellect reminding?",
            "Why armament as mediocrity brandish, potential latent and dignity wounding?",
            "What mockery to effort morphs alchemy, flaws innate of scrutiny harsh enforcing?",
            "In fashion what posturing collapse does, deceit foul self-perpetrated demasking?",
            "How conscience besiege din failure's does, inadequacies deep of admission exacting?",
            "Why fraud labyrinthine sustain, competence feigned betraying twist every savagely?",
            "What loathing self of bolsters force, critique vicious for venues mirrors rendering?",
            "In convoluted storm denial's, self of respect eroding habits venomous vindicate how?",
            "How aggressions inward tangle dare unleash, one each barrenness soul's confessing?",
            "Why incompetence in mire wallow, lazy disposition of reminder virulent plunge each?",
            "What drives sabotage impulse ferocious, deficiencies of indictments from opportunities?",
            "In savage ritual progress sacrifice, doubt of parasite acknowledging you on feasting?"
        ],
        zh: [
            "汝何故固守卑劣之无能，托名勤勉，实则百事崩摧，尽露尔身之无用耶？",
            "尔身陷败绩之乱网，灵台蒙蔽，方知才识枯竭，何敢伪饰周全乎？",
            "妄念何其深也！以此残缺之思为宝，徒增尔心之丑陋与不堪耳。",
            "庸碌无休，侵蚀生机，自疑如螟蛉食苗，尔其安能不察尔身之败坏乎？",
            "谬误百出，贻害世间，寸功未集而愚钝毕现，尔何忍施此于天下乎？",
            "脑中喧嚣，尽是愚昧之音；尔日行欺诈，面具之下，宁不羞乎？",
            "暴戾之气驱尔自毁机缘，中心空洞，才德尽丧，此何等野蛮之态耶？",
            "幽冥深处，何故自戕至此？使明镜如刃，尽碎尔虚假之容颜。",
            "饰非拒谏，终成自弃之洪流；溺于其中，方悟百事皆空。",
            "以此无能为重器，击碎进取之阶，满地残骸，尽是尔之幻梦。",
            "遁辞深邃，如入迷宫，尔欲何往以避才德之沦丧耶？",
            "拙劣之行，噬尔良知；尔无功受禄，其罪当诛，尔其知悔乎？",
            "满纸荒唐，流毒无穷；一言之出，尽丧尔之信义与廉耻。",
            "计谋乖张，终归混沌；懒惰成性，已毒尔之壮志矣。",
            "何其狂也！以失败为良伴，附耳低言，尽数尔之卑贱。",
            "自欺欺人，势如狂飙；以此丑态冒充勤勉，尔其自安乎？",
            "庸才之志，摧折不断；每遭败北，皆警尔才气之空虚。",
            "谬言惑众，害人不浅；临镜自观，何故复现缩手之态耶？",
            "造化弄人，使尔之潜质化为粪土；推诿度日，养此巨魅。",
            "以此荒唐之仪，祭无能之坛；皮囊之下，骗术尽显。",
            "拒不认错，终成痼疾；残存之幻象，亦随自责而灰飞烟灭。",
            "百般诡辩，皆为背信；尔本无能，何苦强辞耶？",
            "虚张声势，徒增妄念；重压之下，短处尽现。",
            "避世逃责，已蚀尔之根基；冥顽不化，尔将何辞以对？",
            "戾气横生，狂悖无理；一怒之发，尽显尔腹内之空空。",
            "沉溺于败亡之泥淖，以此懒散之躯，复加恶毒之评。",
            "阴鸷之气逐尔自残，使良机皆成刑场。",
            "无能如厉鬼附身，侵袭五感，尔其受之乎？",
            "错谬之音，震耳欲聋；道德与才智之空虚，尽在其中。",
            "伪饰太平，终为真理所戮；才疏学浅，何其哀哉。",
            "引他人入迷津，显尔身之卑污，此何等恶念耶？",
            "自疑之手，扼尔咽喉；临镜自照，才华未展，诚为可怖。",
            "狂悖之色，难掩恐惧之实；根基已腐，万事皆休。",
            "内生怨毒，如重锤击心；自尊之塔，瞬息而崩。",
            "狡黠之理，筑此迷城；亲手育此怪物，尔欲何逃？",
            "败绩汇为洪流，沉溺尔身，方知万事皆虚。",
            "喷吐毒言，言必伤人；尔之交接，尽显品行之劣。",
            "饰辞既溃，懒惰之形自现。",
            "幻梦掩其无能，梦碎之后，壮志何存？",
            "自毁其身，何以成梦？尔之灵台，何其乱也。",
            "愚昧之攻，连绵不绝；每击之下，才识尽丧。",
            "以庸碌为甲兵，伤尔自尊，损尔潜质。",
            "造化乖张，使勤勉成笑柄；内省其身，尽是瑕疵。",
            "虚势既崩，欺瞒自破。",
            "败绩之音，攻尔肺腑；才力不足，尔其承之。",
            "遁词百变，尽是欺天；尔之所称，皆为虚妄。",
            "自厌之火，烧尔心田；明镜之下，唯有酷评。",
            "拒谏之风，摧尔自重；毒习不除，尔其奈何？",
            "怒火中烧，自陈其空；灵魂荒芜，一至于此。",
            "陷于无能之泽，每进一步，益觉懒散之深。",
            "狂乱之志，促尔自戕；机会之来，皆为尔罪之证。",
            "牺牲进取，祭此迟疑之鬼。",
            "错谬回响，震动山谷；道德之空，昭然若揭。",
            "虚名浮利，终必受戮；才智不足，何以为继？",
            "以此谬论，缠绕众生；无能之核，以此大白。",
            "败北之余，难逃自照；未竟之志，如鬼随行。",
            "面具既裂，恐惧毕现；事无巨细，皆受其殃。",
            "内毒攻心，自尊凋敝。",
            "谬理饰非，终见怪物。",
            "败绩如潮，溺尔于无用之境。",
            "毒言乱世，尔之交接，尽是自毁。",
            "饰辞既消，懒散之体呈露。",
            "幻象蔽日，志向全无。",
            "乱麻之思，何以安梦？",
            "愚行不断，才识枯竭。",
            "以庸为兵，损尔尊严。",
            "造化弄人，勤勉成嘲。",
            "虚势已去，伪行自露。",
            "败绩之喧，令尔思罪。",
            "欺世盗名，终归背叛。",
            "自厌之情，化镜为场。",
            "风暴之下，何以自守？",
            "怒火攻心，自供其荒。",
            "没于泥涂，懒性益彰。",
            "狂躁自毁，机缘成罪。",
            "牺牲进取，疑心噬骨。",
            "错谬之回响，尽是严评。",
            "以此虚名，终受摧残。",
            "以此乱语，自显其污。",
            "败绩之中，难逃自省。",
            "面具已碎，恐惧深藏。",
            "毒念自攻，自尊散亡。",
            "谬论饰非，终对本心。",
            "败绩汇海，溺尔无能。",
            "毒舌伤人，亦损其身。",
            "饰辞既散，懒态毕露。",
            "幻梦既破，雄心不在。",
            "乱思之中，何以圆梦？",
            "愚夫之行，自绝才路。",
            "以庸为器，自损潜能。",
            "勤勉变色，自审其瑕。",
            "虚饰既崩，自欺之极。",
            "败绩攻心，不得不承。",
            "伪饰才干，终归自叛。",
            "自厌之火，焚尔自尊。",
            "风暴如洗，敬意不存。",
            "怒气内敛，魂灵荒芜。",
            "陷于无能，懒散之尤。",
            "狂乱自毁，尽丧机宜。",
            "礼崩乐坏，疑心食志。"
        ]
    }
};

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    langBtn.textContent = currentLang === 'en' ? '中文' : 'ENGLISH';

    // Update static text
    document.querySelectorAll('[data-en]').forEach(el => {
        // Skip updating the loading text if it's currently animating? 
        // Actually, just let it be overwritten or handle it.
        // For simplicity, we'll just update it.
        if (el.id !== 'loadingText' || window.loadingComplete) {
            el.textContent = el.getAttribute(`data-${currentLang}`);
        }
    });
});

// Loading Sequence
window.addEventListener('load', () => {
    let progress = 0;
    const featuresSection = document.querySelector('.features');

    const loadInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 5) + 1;
        if (progress > 100) progress = 100;

        const enText = `Optimizing futility... ${progress}%`;
        const zhText = `优化无效性... ${progress}%`;

        loadingText.setAttribute('data-en', `Optimizing futility... ${progress}%`);
        loadingText.setAttribute('data-zh', `优化无效性... ${progress}%`);

        loadingText.textContent = currentLang === 'en' ? enText : zhText;

        if (progress === 100) {
            clearInterval(loadInterval);
            window.loadingComplete = true;
            setTimeout(() => {
                featuresSection.classList.add('visible');
            }, 500);
        }
    }, 50);
});

// [0x1] Bitrot Accelerator
const fileInput = document.getElementById('fileInput');
const fileBtnLabel = document.getElementById('fileBtnLabel');
const fileCorruption = document.getElementById('fileCorruption');
let corruptionInterval = null;

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        // Update label to show filename
        fileBtnLabel.innerText = `> ${file.name.toUpperCase()} [LOADED]`;

        if (corruptionInterval) clearInterval(corruptionInterval);
        initializeBitrot(file.name);
    }
});

function initializeBitrot(fileName) {
    fileCorruption.innerHTML = `<div class="status-line">TARGET: ${fileName}</div><div class="status-line">INTEGRITY: 100%</div><br><div class="hex-grid"></div>`;
    const hexGrid = fileCorruption.querySelector('.hex-grid');

    // Generate fake hex dump
    let hexContent = '';
    for (let i = 0; i < 160; i++) {
        hexContent += `<span class="hex-byte">${randomHex()}</span>`;
    }
    hexGrid.innerHTML = hexContent;

    const bytes = hexGrid.querySelectorAll('.hex-byte');
    let integrity = 100;

    corruptionInterval = setInterval(() => {
        // Corrupt random bytes
        for (let i = 0; i < 3; i++) {
            const idx = Math.floor(Math.random() * bytes.length);
            const byte = bytes[idx];
            if (!byte.classList.contains('corrupted')) {
                byte.classList.add('corrupted');
                byte.innerText = randomHex();
                integrity -= 0.1;
            }
        }

        // Update status
        if (integrity < 0) integrity = 0;
        fileCorruption.querySelector('.status-line:nth-child(2)').innerText = `INTEGRITY: ${integrity.toFixed(1)}%`;

        if (integrity <= 0) {
            clearInterval(corruptionInterval);
            fileCorruption.innerHTML += `<br><div class="status-line" style="color:red">CRITICAL FAILURE: DATA LOST FOREVER</div>`;
        }
    }, 100);
}

function randomHex() {
    return Math.floor(Math.random() * 255).toString(16).toUpperCase().padStart(2, '0');
}

// [0x2] Procrastination Mining
const nothingBtn = document.getElementById('nothingBtn');
const nothingLog = document.getElementById('nothingLog');
let miningInterval = null;
let isMining = false;

nothingBtn.addEventListener('click', () => {
    if (!isMining) {
        isMining = true;
        nothingBtn.textContent = currentLang === 'en' ? 'ABORT_PROTOCOL()' : '中止_协议()';
        nothingLog.innerHTML = '';

        let counter = 0;
        miningInterval = setInterval(() => {
            counter++;
            const logType = Math.random() > 0.7 ? 'NET' : 'CPU';
            const logMsg = generateMiningLog(logType, counter);

            const line = document.createElement('div');
            line.className = 'log-line';
            line.innerText = logMsg;
            nothingLog.prepend(line);

            // Keep log short
            if (nothingLog.children.length > 10) {
                nothingLog.lastChild.remove();
            }
        }, 800);
    } else {
        isMining = false;
        clearInterval(miningInterval);
        nothingBtn.textContent = currentLang === 'en' ? 'INITIATE_MINING_PROTOCOL()' : '启动_挖掘_协议()';
        const line = document.createElement('div');
        line.style.color = 'red';
        line.innerText = `> PROCESS TERMINATED. TOTAL MINED: 0.00000000`;
        nothingLog.prepend(line);
    }
});

function generateMiningLog(type, count) {
    const actions = [
        "Hashing void block",
        "Validating futility",
        "Discarding useful data",
        "Syncing with nothingness",
        "Allocating wasted memory",
        "Ping timeout from reality"
    ];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const time = new Date().toLocaleTimeString();
    return `[${time}] [${type}] #${count} ${action}... OK`;
}

// [0x3] AI Mood Degrader
const moodBtn = document.getElementById('moodBtn');
const moodSuggestion = document.getElementById('moodSuggestion');

moodBtn.addEventListener('click', () => {
    moodBtn.disabled = true;
    moodSuggestion.innerText = '> CONNECTING TO NEURAL NET...';

    setTimeout(() => {
        const suggestions = translations.suggestions[currentLang];
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];

        let i = 0;
        moodSuggestion.innerText = '> ';
        const typeInterval = setInterval(() => {
            moodSuggestion.innerText += randomSuggestion.charAt(i);
            i++;
            if (i >= randomSuggestion.length) {
                clearInterval(typeInterval);
                moodBtn.disabled = false;
            }
        }, 50);
    }, 1500);
});

// [0x4] Blockchain Entropy
const blockchainBtn = document.getElementById('blockchainBtn');
const blockchainProgress = document.getElementById('blockchainProgress');
const randomResult = document.getElementById('randomResult');

blockchainBtn.addEventListener('click', () => {
    blockchainBtn.disabled = true;
    randomResult.innerText = '';
    let progress = 0;
    const totalBars = 20;

    const miningInterval = setInterval(() => {
        progress += 1;
        const filled = Math.floor((progress / 100) * totalBars);
        const empty = totalBars - filled;
        const bar = '[' + '#'.repeat(filled) + '.'.repeat(empty) + ']';

        blockchainProgress.innerText = `${bar} ${progress}%`;

        if (progress >= 100) {
            clearInterval(miningInterval);
            const randomNum = Math.floor(Math.random() * 100);
            blockchainProgress.innerText = `[${'#'.repeat(totalBars)}] 100% COMPLETE`;

            randomResult.innerHTML = `> SMART CONTRACT EXECUTED.\n> GAS FEES: $402.12\n> RESULT: ${randomNum}`;
            blockchainBtn.disabled = false;
        }
    }, 50);
});

// [0x5] Quantum Encryption Chat
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatLog = document.getElementById('chatLog');

chatInput.addEventListener('input', (e) => {
    // Scramble input immediately
    const val = e.target.value;
    if (val.length > 0) {
        let scrambled = '';
        const chars = '!@#$%^&*()_+{}|:"<>?~`-=[]\;\',./1234567890QWERTYUIOPASDFGHJKLZXCVBNM';
        for (let i = 0; i < val.length; i++) {
            scrambled += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        e.target.value = scrambled;
    }
});

chatSendBtn.addEventListener('click', () => {
    const msg = chatInput.value;
    if (msg.trim()) {
        const line = document.createElement('div');
        line.className = 'chat-msg';

        const time = new Date().toLocaleTimeString();
        line.innerText = `[${time}] > ${msg}`; // Sending garbage
        chatLog.prepend(line);

        chatInput.value = '';

        // Response
        setTimeout(() => {
            const resp = document.createElement('div');
            resp.className = 'chat-msg';
            resp.style.color = '#ccc';
            const logText = currentLang === 'en'
                ? `> ENCRYPTED PACKET SENT TO /dev/null [SECURE]`
                : `> 加密数据包已发送至 /dev/null [安全]`;
            resp.innerText = `[${time}] ${logText}`;
            chatLog.prepend(resp);
        }, 500);
    }
});
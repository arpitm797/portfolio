type ProjectArtworkProps = { project: string };

/** Bespoke, lightweight interface illustrations used as project cover art. */
export function ProjectArtwork({ project }: ProjectArtworkProps) {
  return (
    <svg className={`artwork-svg artwork-${project}`} viewBox="0 0 680 320" role="img" aria-label={`${project.replace(/-/g, " ")} interface illustration`}>
      <defs>
        <linearGradient id={`${project}-glow`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a98cff" stopOpacity=".34"/><stop offset="1" stopColor="#64d9ec" stopOpacity=".06"/></linearGradient>
        <linearGradient id={`${project}-accent`} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#b89aff"/><stop offset="1" stopColor="#8ce3ff"/></linearGradient>
      </defs>
      <rect width="680" height="320" rx="18" fill="#10131f"/>
      <rect x="1" y="1" width="678" height="318" rx="17" fill={`url(#${project}-glow)`} stroke="#ffffff" strokeOpacity=".09"/>
      <rect x="18" y="18" width="644" height="284" rx="12" fill="#0d101a" stroke="#ffffff" strokeOpacity=".1"/>
      <path d="M18 54h644" stroke="#ffffff" strokeOpacity=".08"/>
      <circle cx="38" cy="36" r="4" fill="#8ebaff"/><circle cx="53" cy="36" r="4" fill="#9cc8f4"/><circle cx="68" cy="36" r="4" fill="#9acfff"/>
      {project === "nura-app-builder" && <>
        <text x="92" y="40" fill="#f0edf8" fontSize="11" fontFamily="Arial" fontWeight="700">nura / studio</text>
        <rect x="36" y="76" width="275" height="196" rx="9" fill="#171a29" stroke="#ffffff" strokeOpacity=".08"/>
        <text x="54" y="101" fill="#aaa3c4" fontSize="9" fontFamily="Arial">YOUR IDEA</text>
        <text x="54" y="125" fill="#e9e5f4" fontSize="13" fontFamily="Arial">A reading tracker for curious minds</text>
        <rect x="54" y="143" width="232" height="1" fill="#ffffff" fillOpacity=".1"/>
        <text x="54" y="169" fill="#aaa3c4" fontSize="9" fontFamily="Arial">GENERATED DIRECTION</text>
        <rect x="54" y="182" width="206" height="7" rx="3" fill="#c0adf4" fillOpacity=".65"/><rect x="54" y="199" width="224" height="5" rx="2" fill="#ffffff" fillOpacity=".22"/><rect x="54" y="212" width="184" height="5" rx="2" fill="#ffffff" fillOpacity=".15"/>
        <rect x="54" y="234" width="82" height="22" rx="6" fill="#a68afb"/><text x="66" y="248" fill="#171322" fontSize="8" fontFamily="Arial" fontWeight="700">Refine concept</text>
        <rect x="342" y="72" width="278" height="204" rx="12" fill="#171a29" stroke="#ffffff" strokeOpacity=".12"/>
        <rect x="355" y="85" width="252" height="34" rx="7" fill="#22263a"/><circle cx="373" cy="102" r="6" fill="#b49aff"/><rect x="386" y="98" width="88" height="7" rx="3" fill="#ffffff" fillOpacity=".63"/><rect x="581" y="96" width="14" height="12" rx="4" fill="#8ce3ff" fillOpacity=".7"/>
        <text x="362" y="145" fill="#f0edf8" fontSize="15" fontFamily="Arial" fontWeight="700">Your next great read</text>
        <text x="362" y="162" fill="#9699ad" fontSize="9" fontFamily="Arial">Keep every chapter in view.</text>
        <rect x="362" y="176" width="75" height="73" rx="7" fill="#a88afa" fillOpacity=".3"/><rect x="446" y="176" width="75" height="73" rx="7" fill="#a5d5ff" fillOpacity=".22"/><rect x="530" y="176" width="75" height="73" rx="7" fill="#90bfff" fillOpacity=".2"/>
        <rect x="372" y="225" width="34" height="5" rx="2" fill="#f5efff" fillOpacity=".55"/><rect x="456" y="225" width="34" height="5" rx="2" fill="#f5efff" fillOpacity=".5"/><rect x="540" y="225" width="34" height="5" rx="2" fill="#f5efff" fillOpacity=".45"/>
      </>}
      {project === "codearena" && <>
        <text x="92" y="40" fill="#f0edf8" fontSize="11" fontFamily="Arial" fontWeight="700">codearena</text>
        <rect x="36" y="72" width="164" height="208" rx="9" fill="#171a29" stroke="#ffffff" strokeOpacity=".08"/>
        <text x="52" y="96" fill="#aaa3c4" fontSize="9" fontFamily="Arial">PROBLEM  ·  014</text>
        <text x="52" y="120" fill="#f0edf8" fontSize="14" fontFamily="Arial" fontWeight="700">Merge intervals</text>
        <rect x="52" y="134" width="124" height="5" rx="2" fill="#ffffff" fillOpacity=".25"/><rect x="52" y="147" width="111" height="5" rx="2" fill="#ffffff" fillOpacity=".17"/><rect x="52" y="160" width="129" height="5" rx="2" fill="#ffffff" fillOpacity=".17"/>
        <rect x="52" y="182" width="132" height="55" rx="6" fill="#0c0e17"/><text x="62" y="200" fill="#afdaff" fontSize="9" fontFamily="monospace">[[1,3],[2,6]]</text><text x="62" y="217" fill="#c9b7ff" fontSize="9" fontFamily="monospace">→ [[1,6]]</text>
        <rect x="52" y="250" width="80" height="19" rx="5" fill="#b69aff"/><text x="65" y="263" fill="#171322" fontSize="8" fontFamily="Arial" fontWeight="700">Submit code</text>
        <rect x="214" y="72" width="407" height="208" rx="9" fill="#121520" stroke="#ffffff" strokeOpacity=".09"/>
        <rect x="214" y="72" width="407" height="30" rx="9" fill="#191d2a"/><text x="231" y="91" fill="#aaa3c4" fontSize="9" fontFamily="Arial">solution.ts</text><circle cx="596" cy="87" r="4" fill="#85c8ff"/>
        <text x="236" y="127" fill="#777d96" fontSize="10" fontFamily="monospace">01</text><text x="264" y="127" fill="#c4aaff" fontSize="10" fontFamily="monospace">function</text><text x="323" y="127" fill="#e8e3f2" fontSize="10" fontFamily="monospace">merge(intervals) {'{'}</text>
        <text x="236" y="149" fill="#777d96" fontSize="10" fontFamily="monospace">02</text><text x="264" y="149" fill="#8ce3ff" fontSize="10" fontFamily="monospace">const sorted = intervals.sort(...)</text>
        <text x="236" y="171" fill="#777d96" fontSize="10" fontFamily="monospace">03</text><text x="264" y="171" fill="#e8e3f2" fontSize="10" fontFamily="monospace">return combine(sorted);</text>
        <text x="236" y="193" fill="#777d96" fontSize="10" fontFamily="monospace">04</text><text x="264" y="193" fill="#e8e3f2" fontSize="10" fontFamily="monospace">{'}'}</text>
        <rect x="230" y="221" width="375" height="43" rx="7" fill="#0d1719" stroke="#68baff" strokeOpacity=".3"/><circle cx="248" cy="242" r="5" fill="#85c8ff"/><text x="263" y="245" fill="#9ccfff" fontSize="9" fontFamily="Arial">All tests passed</text><text x="555" y="245" fill="#8d94a7" fontSize="8" fontFamily="Arial">42 ms</text>
      </>}
      {project === "real-time-collaboration" && <>
        <text x="92" y="40" fill="#f0edf8" fontSize="11" fontFamily="Arial" fontWeight="700">common ground</text>
        <rect x="36" y="72" width="154" height="208" rx="9" fill="#171a29" stroke="#ffffff" strokeOpacity=".08"/>
        <text x="53" y="97" fill="#aaa3c4" fontSize="9" fontFamily="Arial">WORKSPACE</text>
        <rect x="48" y="110" width="130" height="27" rx="6" fill="#28243a"/><circle cx="63" cy="123" r="4" fill="#bd9cff"/><rect x="74" y="120" width="72" height="6" rx="3" fill="#e6e0f1" fillOpacity=".7"/>
        <circle cx="61" cy="155" r="4" fill="#8fcaff"/><rect x="74" y="152" width="64" height="6" rx="3" fill="#a6a8b9" fillOpacity=".6"/>
        <circle cx="61" cy="183" r="4" fill="#9cc8f4"/><rect x="74" y="180" width="74" height="6" rx="3" fill="#a6a8b9" fillOpacity=".6"/>
        <rect x="52" y="214" width="118" height="1" fill="#ffffff" fillOpacity=".1"/><text x="53" y="237" fill="#8f93a6" fontSize="8" fontFamily="Arial">3 people online</text><circle cx="62" cy="255" r="7" fill="#bd9cff"/><circle cx="80" cy="255" r="7" fill="#8fcaff"/><circle cx="98" cy="255" r="7" fill="#9cc8f4"/>
        <rect x="205" y="72" width="416" height="208" rx="9" fill="#131622" stroke="#ffffff" strokeOpacity=".08"/>
        <text x="230" y="105" fill="#f0edf8" fontSize="16" fontFamily="Arial" fontWeight="700">Launch notes</text><text x="230" y="124" fill="#8f93a6" fontSize="9" fontFamily="Arial">A shared document · saved just now</text>
        <rect x="230" y="143" width="252" height="6" rx="3" fill="#e7e1f2" fillOpacity=".62"/><rect x="230" y="160" width="343" height="5" rx="2" fill="#ffffff" fillOpacity=".19"/><rect x="230" y="174" width="317" height="5" rx="2" fill="#ffffff" fillOpacity=".15"/>
        <rect x="230" y="198" width="154" height="19" rx="4" fill="#a789ff" fillOpacity=".24"/><rect x="230" y="204" width="139" height="5" rx="2" fill="#d9caff" fillOpacity=".76"/>
        <rect x="230" y="235" width="322" height="5" rx="2" fill="#ffffff" fillOpacity=".16"/><rect x="230" y="249" width="261" height="5" rx="2" fill="#ffffff" fillOpacity=".13"/>
        <path d="M388 211v17m0-17h8" stroke="#c7aaff" strokeWidth="2"/><rect x="397" y="216" width="44" height="17" rx="5" fill="#a789ff"/><text x="404" y="228" fill="#171322" fontSize="7" fontFamily="Arial">Maya</text>
        <circle cx="581" cy="97" r="7" fill="#bd9cff"/><circle cx="602" cy="97" r="7" fill="#8fcaff"/>
      </>}
      {project === "course-selling-web-application" && <>
        <text x="92" y="40" fill="#f0edf8" fontSize="11" fontFamily="Arial" fontWeight="700">learnwell</text>
        <rect x="36" y="72" width="112" height="208" rx="9" fill="#171a29" stroke="#ffffff" strokeOpacity=".08"/><circle cx="58" cy="94" r="9" fill="#9bcaff" fillOpacity=".65"/><rect x="76" y="90" width="54" height="7" rx="3" fill="#e9e4f0" fillOpacity=".7"/>
        <rect x="50" y="120" width="84" height="7" rx="3" fill="#b99cff" fillOpacity=".72"/><rect x="50" y="141" width="69" height="5" rx="2" fill="#ffffff" fillOpacity=".2"/><rect x="50" y="157" width="73" height="5" rx="2" fill="#ffffff" fillOpacity=".2"/><rect x="50" y="173" width="60" height="5" rx="2" fill="#ffffff" fillOpacity=".2"/><rect x="50" y="189" width="76" height="5" rx="2" fill="#ffffff" fillOpacity=".2"/>
        <rect x="50" y="225" width="84" height="34" rx="6" fill="#9bcaff" fillOpacity=".17"/><text x="59" y="240" fill="#c6e1ff" fontSize="8" fontFamily="Arial">12 courses</text><text x="59" y="252" fill="#aaa3c4" fontSize="7" fontFamily="Arial">in your library</text>
        <rect x="164" y="72" width="457" height="78" rx="9" fill="#191a2a"/><rect x="181" y="88" width="214" height="11" rx="5" fill="#f0edf8" fillOpacity=".83"/><rect x="181" y="108" width="174" height="6" rx="3" fill="#ffffff" fillOpacity=".23"/><rect x="181" y="123" width="73" height="17" rx="5" fill="#b69aff"/><text x="194" y="135" fill="#171322" fontSize="7" fontFamily="Arial" fontWeight="700">Browse courses</text><circle cx="551" cy="111" r="30" fill="#8ebcf0" fillOpacity=".19"/><path d="M540 111h22M551 100v22" stroke="#c6e1ff" strokeWidth="2"/>
        <text x="165" y="176" fill="#f0edf8" fontSize="12" fontFamily="Arial" fontWeight="700">Popular this week</text>
        <rect x="164" y="188" width="142" height="91" rx="8" fill="#242038"/><rect x="316" y="188" width="142" height="91" rx="8" fill="#1b2c37"/><rect x="468" y="188" width="142" height="91" rx="8" fill="#1c2c45"/>
        <circle cx="234" cy="216" r="15" fill="#b59aff" fillOpacity=".48"/><path d="M229 208l12 8-12 8z" fill="#eee8ff" fillOpacity=".85"/><circle cx="387" cy="216" r="15" fill="#9ad7ff" fillOpacity=".46"/><path d="M382 208l12 8-12 8z" fill="#e8fbff" fillOpacity=".85"/><circle cx="539" cy="216" r="15" fill="#8fbfff" fillOpacity=".46"/><path d="M534 208l12 8-12 8z" fill="#e8f4ff" fillOpacity=".85"/>
        <rect x="178" y="244" width="88" height="5" rx="2" fill="#f0edf8" fillOpacity=".66"/><rect x="330" y="244" width="92" height="5" rx="2" fill="#f0edf8" fillOpacity=".66"/><rect x="482" y="244" width="94" height="5" rx="2" fill="#f0edf8" fillOpacity=".66"/>
      </>}
      {project === "nura-virtual-assistant" && <>
        <text x="92" y="40" fill="#f0edf8" fontSize="11" fontFamily="Arial" fontWeight="700">nura assistant</text>
        <rect x="36" y="72" width="250" height="208" rx="9" fill="#171a29" stroke="#ffffff" strokeOpacity=".08"/>
        <text x="56" y="101" fill="#aaa3c4" fontSize="9" fontFamily="Arial">VOICE SESSION</text><text x="56" y="130" fill="#f0edf8" fontSize="15" fontFamily="Arial" fontWeight="700">Good afternoon, Arpit.</text><text x="56" y="150" fill="#9b9eb1" fontSize="9" fontFamily="Arial">What would you like to get done?</text>
        <rect x="56" y="174" width="201" height="43" rx="8" fill="#222137"/><circle cx="75" cy="195" r="8" fill="#b69aff" fillOpacity=".8"/><rect x="92" y="190" width="126" height="5" rx="2" fill="#e4def3" fillOpacity=".62"/><rect x="92" y="201" width="94" height="4" rx="2" fill="#ffffff" fillOpacity=".22"/>
        <rect x="56" y="232" width="201" height="30" rx="7" fill="#11131e" stroke="#ffffff" strokeOpacity=".1"/><text x="69" y="251" fill="#878a9f" fontSize="8" fontFamily="Arial">Ask Nura anything...</text>
        <rect x="309" y="72" width="312" height="208" rx="9" fill="#121520" stroke="#ffffff" strokeOpacity=".08"/>
        <circle cx="466" cy="153" r="55" fill="#a889ff" fillOpacity=".08"/><circle cx="466" cy="153" r="39" fill="#a889ff" fillOpacity=".12" stroke="#c3aaff" strokeOpacity=".52"/><circle cx="466" cy="153" r="22" fill="url(#nura-virtual-assistant-accent)" fillOpacity=".65"/>
        <path d="M394 222c10-16 13-16 22 0s13 16 22 0 13-16 22 0 13 16 22 0 13-16 22 0 13 16 22 0 13-16 22 0" fill="none" stroke="#9d8bea" strokeWidth="2" strokeLinecap="round" opacity=".8"/>
        <text x="421" y="257" fill="#a9a5ba" fontSize="8" fontFamily="Arial">LISTENING · READY TO HELP</text>
        <rect x="571" y="91" width="31" height="19" rx="6" fill="#1d2b42"/><circle cx="581" cy="100" r="3" fill="#85c8ff"/><text x="589" y="103" fill="#c1e3ff" fontSize="6" fontFamily="Arial">ON</text>
      </>}
    </svg>
  );
}

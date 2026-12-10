import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={22} basicObedience={"Sing or play a musical instrument in public where strangers can hear you and be inspired by you. If no suitable public areas are located nearby, compose an original poem about Seramaydiel's influence in your life and leave it where a passing stranger may find it."} basicBenefit={"Gain a +4 sacred bonus on saving throws against sonic effects."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Communicator (Sp)** ‹spell/comprehend languages› 3/day, ‹spell/whispering wind› 2/day, or ‹spell/sculpt sound› 1/day",icons1:["magic"],boon2:"**Quiet Muse (Sp)** You can cast ‹feat/silenced› ‹spell/brilliant inspiration› three times per day.",icons2:[],boon3:"**Paralyzing Song (Su)** You make music with such skill and pathos that all around you become frozen still. Once per day as a <strong className=\"hl\">full-round action</strong>, you may attempt a Perform (keyboard, percussion, string, wind, or sing) check. All enemies within 30 feet who can hear you must make a successful Will save (DC equal to the result of your Perform check) or be affected as though by ‹spell/hold monster› for as long as you continue playing.",icons3:[]}}} />;
};

export default Info;

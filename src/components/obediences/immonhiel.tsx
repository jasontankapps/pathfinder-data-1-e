import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={14} basicObedience={"Fill your mouth with fresh, fragrant herbs. Recline in a tub or pool of cool water with a live toad on your breast and meditate on the teachings of Immonhiel for 1 hour, then let the toad go."} basicBenefit={"Gain a +4 sacred bonus on saves against disease."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Grower of Herbs (Sp)** ‹spell/cure light wounds› 3/day, ‹spell/barkskin› 2/day, or ‹spell/lily pad stride› 1/day",icons1:["magic"],boon2:"**Swamp Healer (Sp)** You can cast ‹feat/empowered› ‹spell/heal› 1/day.",icons2:[],boon3:"**Vine Caller (Su)** Once per day you can summon a Large mass of living plant matter. The plant matter has the statistics of a ‹monster/viper vine›, but is chaotic good. The viper vine follows your commands perfectly for 1 minute per HD before vanishing back to Elysium.",icons3:[]}}} />;
};

export default Info;

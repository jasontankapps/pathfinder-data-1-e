import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={14} basicObedience={"Surround yourself in a burning circle of flames at least 5 feet out from where you stand, chanting prayers until the flames burn down to coals or smoke from any source harms you."} basicBenefit={"Gain a +4 sacred bonus on saves against fire-based spells and attacks."} benefitIcons={["def"]} monitor={{simple:{boon1:"**Ascended (Sp)** ‹spell/anticipate peril› 3/day, ‹spell/detect thoughts› 2/day, or ‹spell/heroism› 1/day",icons1:["magic"],boon2:"**Crownless Crown (Ex)** You gain a halo of illusory protean symbols around your head. Once per day, you can call upon it to invoke a ‹monster/keketar«'s› reshape reality ability, except it functions as a 7th-level spell rather than a 9th-level spell.",icons2:[],boon3:"**Mantle of Revelation (Sp)** You can cast ‹spell/foresight› once per day.",icons3:["magic"]}}} />;
};

export default Info;

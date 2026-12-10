import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={18} basicObedience={"Mark your brow with five colored stripes and hang suncatchers on as many public buildings as you can. If no buildings are around, hang the suncatchers from a tree or natural formation instead. Never hang a suncatcher in the same place 2 days in a row."} basicBenefit={"Gain a +4 sacred bonus on saving throws against fire effects."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Motley Magic (Sp)** ‹spell/color spray› 3/day, ‹spell/hypnotic pattern› 2/day, or ‹spell/deep slumber› 1/day",icons1:["magic"],boon2:"**Prismatic Body (Su)** You gain a +4 sacred bonus on saves against effects that would blind you. In addition, whenever you make a successful saving throw against a spell or effect with the light descriptor (such as ‹spell/sunbeam›), you can choose to ignore the effect entirely and redirect its path toward two different creatures or spaces within 30 feet of you. The designated creatures or spaces are affected as though they were caught in the effect's area or were targeted by the effect.",icons2:[],boon3:"**Rainbow Orb (Sp)** You can cast ‹spell/prismatic sphere› once per day.",icons3:["magic"]}}} />;
};

export default Info;

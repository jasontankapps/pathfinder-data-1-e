import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={20} basicObedience={"Seek out the most verdant plant life in the immediate area and achieve sexual release amidst it, either alone or accompanied. At the moment of climax, whisper a secret belonging to someone else. This secret must be different every time."} basicBenefit={"You gain a +4 profane bonus on saves against mind-affecting effects."} benefitIcons={["def"]} fey={{simple:{boon1:"**Compelling Presence (Sp)** ‹spell/charm person› 3/day, ‹spell/enthrall› 2/day, or ‹spell/suggestion› 1/day",icons1:["magic"],boon2:"**Suble Influence (Sp)** You can cast ‹spell/dominate person› three times per day, though you don't need to share a common language with the target to give it complex commands.",icons2:["magic"],boon3:"**Beguiling Touch (Sp)** You can cast ‹spell/dominate monster› once per day. If you make a successful touch attack against the target as part of the casting, the save DC of the spell increases by 2.",icons3:["boost","touch","magic"]}}} />;
};

export default Info;

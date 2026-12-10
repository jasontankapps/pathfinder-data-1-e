import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={12} basicObedience={"Write a truth on a scrap of parchment, roll the parchment in honey, and hold it in your mouth until the honey dissolves."} basicBenefit={"Gain a +4 sacred bonus on saves against illusions."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Adept Debater (Sp)** ‹spell/comprehend languages› 3/day, ‹spell/enthrall› 2/day, or ‹spell/tongues› 1/day",icons1:["magic"],boon2:"**Unbeamed Eye (Sp)** You can cast ‹feat/silenced› ‹spell/true seeing› three times per day. This ability is the equivalent of a 7th-level spell.",icons2:[],boon3:"**Thunder of Truth (Su)** Once per day, you can emit a powerful roar that affects a 60-foot cone with the effects of a ‹spell/holy word› spell and also deals 2d6 points of sonic damage to all creatures in the area (Fortitude negates; DC 10 + 1/2 your HD + your Cha modifier). This is a sonic effect.",icons3:[]}}} />;
};

export default Info;

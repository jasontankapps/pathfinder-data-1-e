import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Climb to the highest point you can reach and draw a bead on as many living creatures as you see."} basicBenefit={"Gain a +4 profane bonus on saving throws against death effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/eagle eye› 2/day",icons1:["magic"],boon2:"‹feat/extended› ‹spell/arcane sight› 2/day",icons2:["magic"],boon3:"‹spell/psychic asylum› 2/day",icons3:["magic"]}}} type="rakshasa_immortal" />;
};

export default Info;

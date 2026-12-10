import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={129} basicObedience={"Torture a living creature with red-hot brands or small fires, and meditate on the cries of pain and scent of scorched flesh."} basicBenefit={"Gain a +4 profane bonus on saving throws against fire-based effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/scorching ray› 2/day",icons1:["magic"],boon2:"‹spell/pyrotechnic eruption› 2/day",icons2:["magic"],boon3:"‹spell/contagious flame› 2/day",icons3:["magic"]}}} type="qlippoth_lord" />;
};

export default Info;

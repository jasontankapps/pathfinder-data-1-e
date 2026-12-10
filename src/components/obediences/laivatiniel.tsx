import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Spend an hour creating and then eating a detailed portrait of your mother or father."} basicBenefit={"Gain a +4 profane bonus on saving throws against enchantment effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/unnatural lust› 2/day",icons1:["magic"],boon2:"‹spell/fear› 2/day",icons2:["magic"],boon3:"‹spell/unwilling shield› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;

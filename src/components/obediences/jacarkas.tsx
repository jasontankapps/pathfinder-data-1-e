import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Meditate within earshot of no fewer than a dozen toiling slaves."} basicBenefit={"Gain a +4 profane bonus to your CMD."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/enthrall› 2/day",icons1:["magic"],boon2:"‹spell/charm monster› 2/day",icons2:["magic"],boon3:"‹spell/wither limb› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;

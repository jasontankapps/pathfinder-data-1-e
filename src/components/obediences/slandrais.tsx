import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Sleep on the grave or next to the corpse of someone you knew when the person was alive."} basicBenefit={"Gain a +4 profane bonus on saving throws against charm effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/unnatural lust› 2/day",icons1:["magic"],boon2:"‹spell/scrying› 2/day",icons2:["magic"],boon3:"‹feat/quickened› ‹spell/invisibility› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;

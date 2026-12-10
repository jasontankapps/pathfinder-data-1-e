import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Consume a diluted dose of poison."} basicBenefit={"Gain a +4 profane bonus on saving throws against poison."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/delay poison› 2/day",icons1:["magic"],boon2:"‹spell/poison› 2/day",icons2:["magic"],boon3:"‹feat/extended› ‹spell/cloudkill› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;

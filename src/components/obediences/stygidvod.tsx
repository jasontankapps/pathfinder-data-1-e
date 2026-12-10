import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Smear yourself in and drink the blood of a much younger victim."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects causing aging or ability damage."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/false life› 2/day",icons1:["magic"],boon2:"‹spell/lesser age resistance› 2/day",icons2:["magic"],boon3:"‹spell/heal› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;

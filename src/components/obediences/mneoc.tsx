import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Trick an elderly creature into believing it has forgotten something."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease and effects related to memory."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/false life› 2/day",icons1:["magic"],boon2:"‹spell/modify memory› 2/day",icons2:["magic"],boon3:"‹spell/age resistance› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;

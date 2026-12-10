import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Plot a revolution against a peaceful ruler."} basicBenefit={"Gain a +4 profane bonus on checks associated with grappling."} benefitIcons={["boost","def"]} fiendish={{simple:{boon1:"‹spell/animal messenger› 2/day",icons1:["magic"],boon2:"‹spell/scrying› 2/day",icons2:["magic"],boon3:"‹spell/beast shape IV› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;

import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Dam a small stream or another source of flowing water."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Swim› checks."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/river whip› 2/day",icons1:["magic"],boon2:"‹spell/phantasmal asphixiation› 2/day",icons2:["magic"],boon3:"‹spell/control water› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;

import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Hide an item valuable or sentimental to someone you know."} basicBenefit={"Gain a +4 profane bonus on saving throws against divination effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/darkness› 2/day",icons1:["magic"],boon2:"‹spell/acid pit› 2/day",icons2:["magic"],boon3:"‹spell/phobia› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;

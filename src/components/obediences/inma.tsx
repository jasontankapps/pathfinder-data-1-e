import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Craft delicate origami representing those you seek to rule over."} basicBenefit={"Gain a +4 profane bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/create treasure map› 2/day",icons1:["magic"],boon2:"‹spell/charm monster› 2/day",icons2:["magic"],boon3:"‹feat/extended› ‹spell/dominate person› 2/day",icons3:["magic"]}}} type="oni_daimyo" />;
};

export default Info;

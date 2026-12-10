import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"List the names of those who have wronged you until the writing covers a page, then consume the parchment."} basicBenefit={"Gain a +4 profane bonus on saving throws to resist compulsion effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/nondetection› 1/day",icons1:["magic"],boon2:"‹spell/forcecage› 1/day",icons2:["magic"],boon3:"‹spell/imprisonment› 1/day",icons3:["magic"]}}} type="kyton_demagogue" />;
};

export default Info;

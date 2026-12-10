import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Meditate on how you changed someone's daily routine in an unexpected way the previous day (this should be a painful change)."} basicBenefit={"Gain a +4 profane bonus on saving throws to resist charm effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/hold person› 1/day",icons1:["magic"],boon2:"‹spell/plundered power› 1/day",icons2:["magic"],boon3:"‹spell/freedom› 1/day",icons3:["magic"]}}} type="kyton_demagogue" />;
};

export default Info;

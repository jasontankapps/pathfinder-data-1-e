import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Count the bearings inside a sap, assigning each the name of someone you know and intend to indoctrinate or deceive."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Bluff› checks to tell lies and on saving throws against divination effects."} benefitIcons={["boost","def"]} fiendish={{simple:{boon1:"‹spell/glibness› 1/day",icons1:["magic"],boon2:"‹spell/create mindscape, greater› 1/day",icons2:["magic"],boon3:"‹spell/microcosm› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;

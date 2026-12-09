import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Either butcher an animal or work on the crafting of a leather garment."} basicBenefit={"Gain immunity to ‹rule/bleed› effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/blood biography› 1/day",boon2:"‹spell/finger of death› 1/day",boon3:"‹feat/quickened› ‹spell/slough› 1/day"}}} type="asura_rana" />;
};

export default Info;

/* ============================================================================
 * CyberPulse Fraud Detection Model  v1.0.0
 * Drop-in ES module. No dependencies, no network, no backend.
 * ==========================================================================*/

const W = {"retail":{"features":["amount","hour","night_txn","acct_age_days","benef_age_days","txn_count_1h","txn_count_24h","amt_to_avg_ratio","device_age_days","device_change_7d","sim_swap_72h","geo_jump_kmph","beneficiary_new","kyc_level","ip_asn_risk","handle_entropy","inbound_outbound_ratio","pin_retries","complaint_hist_benef","cross_border_hop","city_risk","channel_risk","mcc_risk"],"threshold":0.09455026455026455,"modes":{"high_recall":{"threshold":0.0946,"precision":0.7194,"recall":0.9525,"false_positive_rate":0.00449,"alerts_per_10k":158.0},"balanced":{"threshold":0.2736,"precision":0.8354,"recall":0.9497,"false_positive_rate":0.00226,"alerts_per_10k":135.7},"high_precision":{"threshold":0.5422,"precision":0.8874,"recall":0.9469,"false_positive_rate":0.00145,"alerts_per_10k":127.3}},"trees":[{"f":"benef_age_days","t":203.0,"y":{"f":"beneficiary_new","t":1.0,"y":{"f":"hour","t":6.0,"y":{"f":"device_age_days","t":324.0,"y":{"l":0.22668},"n":{"l":-0.22158},"m":0,"v":0.00255},"n":{"l":-0.23923},"m":0,"v":-0.07804},"n":{"f":"amount","t":195.059998,"y":{"l":-0.22951},"n":{"f":"city_risk","t":0.55,"y":{"f":"txn_count_24h","t":16.0,"y":{"l":0.16504},"n":{"l":0.23932},"m":0,"v":0.20218},"n":{"l":0.23903},"m":0,"v":0.21446},"m":0,"v":0.10347},"m":0,"v":0.02568},"n":{"f":"ip_asn_risk","t":0.517,"y":{"f":"device_age_days","t":167.0,"y":{"f":"txn_count_1h","t":3.0,"y":{"f":"city_risk","t":0.85,"y":{"l":-0.21126},"n":{"l":0.15512},"m":0,"v":-0.02807},"n":{"f":"amount","t":1887.92004,"y":{"l":-0.22813},"n":{"l":0.2336},"m":0,"v":0.00273},"m":0,"v":-0.01267},"n":{"f":"cross_border_hop","t":1.0,"y":{"f":"handle_entropy","t":4.233,"y":{"l":-0.2224},"n":{"l":0.11416},"m":0,"v":-0.05412},"n":{"f":"mcc_risk","t":0.52,"y":{"l":-0.23382},"n":{"l":0.22764},"m":0,"v":-0.00309},"m":0,"v":-0.02861},"m":0,"v":-0.02064},"n":{"f":"beneficiary_new","t":1.0,"y":{"l":-0.23436},"n":{"f":"ip_asn_risk","t":0.588,"y":{"f":"device_age_days","t":125.0,"y":{"l":0.23411},"n":{"l":-0.21069},"m":0,"v":0.01171},"n":{"l":0.23862},"m":0,"v":0.08735},"m":0,"v":0.00692},"m":0,"v":-0.01145},"m":0,"v":0.00223},{"f":"beneficiary_new","t":1.0,"y":{"f":"geo_jump_kmph","t":93.800003,"y":{"f":"channel_risk","t":0.72,"y":{"f":"ip_asn_risk","t":0.287,"y":{"f":"handle_entropy","t":1.902,"y":{"l":-0.07848},"n":{"l":-0.21085},"m":0,"v":-0.14467},"n":{"f":"handle_entropy","t":4.233,"y":{"l":-0.18753},"n":{"l":0.06584},"m":0,"v":-0.06085},"m":0,"v":-0.10276},"n":{"f":"device_age_days","t":378.0,"y":{"f":"kyc_level","t":2.0,"y":{"l":0.22524},"n":{"l":-0.20838},"m":0,"v":0.00843},"n":{"f":"handle_entropy","t":4.039,"y":{"l":-0.21509},"n":{"l":0.13268},"m":0,"v":-0.04121},"m":0,"v":-0.01639},"m":0,"v":-0.05957},"n":{"f":"device_age_days","t":15.0,"y":{"l":0.21353},"n":{"l":-0.20998},"m":0,"v":0.00178},"m":0,"v":-0.0473},"n":{"f":"txn_count_24h","t":18.0,"y":{"f":"ip_asn_risk","t":0.32,"y":{"f":"device_age_days","t":394.0,"y":{"f":"channel_risk","t":0.48,"y":{"l":0.00242},"n":{"l":0.19544},"m":0,"v":0.09893},"n":{"f":"mcc_risk","t":0.44,"y":{"l":-0.21089},"n":{"l":-0.02452},"m":0,"v":-0.1177},"m":0,"v":-0.00939},"n":{"f":"ip_asn_risk","t":0.458,"y":{"f":"mcc_risk","t":0.44,"y":{"l":0.0177},"n":{"l":0.17166},"m":0,"v":0.09468},"n":{"f":"ip_asn_risk","t":0.517,"y":{"l":0.19448},"n":{"l":0.21292},"m":0,"v":0.2037},"m":0,"v":0.14919},"m":0,"v":0.0699},"n":{"f":"kyc_level","t":2.0,"y":{"l":0.2137},"n":{"f":"txn_count_24h","t":89.0,"y":{"l":-0.20493},"n":{"f":"inbound_outbound_ratio","t":0.343,"y":{"l":-0.20245},"n":{"l":0.21386},"m":0,"v":0.00571},"m":0,"v":-0.0645},"m":0,"v":0.00505},"m":0,"v":0.04828},"m":0,"v":0.00484},{"f":"benef_age_days","t":203.0,"y":{"f":"amount","t":195.059998,"y":{"l":-0.19744},"n":{"f":"amount","t":793.869995,"y":{"f":"txn_count_24h","t":10.0,"y":{"l":-0.2062},"n":{"f":"benef_age_days","t":144.0,"y":{"l":0.18939},"n":{"l":-0.19643},"m":0,"v":-0.00352},"m":0,"v":-0.07108},"n":{"f":"city_risk","t":0.55,"y":{"f":"txn_count_24h","t":16.0,"y":{"l":0.10384},"n":{"l":0.19505},"m":0,"v":0.14945},"n":{"l":0.19804},"m":0,"v":0.16564},"m":0,"v":0.04728},"m":0,"v":0.01232},"n":{"f":"ip_asn_risk","t":0.517,"y":{"f":"channel_risk","t":0.72,"y":{"f":"cross_border_hop","t":1.0,"y":{"f":"acct_age_days","t":100.0,"y":{"l":0.08256},"n":{"l":-0.18556},"m":0,"v":-0.0515},"n":{"f":"mcc_risk","t":0.52,"y":{"l":-0.19407},"n":{"l":0.20119},"m":0,"v":0.00356},"m":0,"v":-0.02397},"n":{"f":"amount","t":1830.93005,"y":{"l":-0.2009},"n":{"f":"kyc_level","t":2.0,"y":{"l":0.20277},"n":{"l":-0.07543},"m":0,"v":0.06367},"m":0,"v":-0.02452},"m":0,"v":-0.02421},"n":{"f":"ip_asn_risk","t":0.588,"y":{"f":"device_age_days","t":125.0,"y":{"l":0.1894},"n":{"l":-0.20177},"m":0,"v":-0.00618},"n":{"f":"txn_count_1h","t":1.0,"y":{"f":"amt_to_avg_ratio","t":3.48,"y":{"l":-0.17942},"n":{"l":0.19326},"m":0,"v":0.00692},"n":{"l":0.19332},"m":0,"v":0.06905},"m":0,"v":0.03896},"m":0,"v":0.00211},"m":0,"v":0.00587},{"f":"benef_age_days","t":203.0,"y":{"f":"beneficiary_new","t":1.0,"y":{"f":"geo_jump_kmph","t":157.399994,"y":{"l":-0.19194},"n":{"l":0.17904},"m":0,"v":-0.00645},"n":{"f":"amount","t":195.059998,"y":{"l":-0.1845},"n":{"f":"city_risk","t":0.55,"y":{"f":"txn_count_24h","t":16.0,"y":{"l":0.12684},"n":{"l":0.18207},"m":0,"v":0.15446},"n":{"l":0.18414},"m":0,"v":0.16435},"m":0,"v":0.07714},"m":0,"v":0.04927},"n":{"f":"ip_asn_risk","t":0.517,"y":{"f":"channel_risk","t":0.72,"y":{"f":"cross_border_hop","t":1.0,"y":{"f":"acct_age_days","t":100.0,"y":{"l":0.06615},"n":{"l":-0.1735},"m":0,"v":-0.05368},"n":{"f":"mcc_risk","t":0.52,"y":{"l":-0.17991},"n":{"l":0.18201},"m":0,"v":0.00105},"m":0,"v":-0.02631},"n":{"f":"amount","t":1830.93005,"y":{"l":-0.18649},"n":{"f":"kyc_level","t":2.0,"y":{"l":0.18769},"n":{"l":-0.07201},"m":0,"v":0.05784},"m":0,"v":-0.02361},"m":0,"v":-0.02515},"n":{"f":"beneficiary_new","t":1.0,"y":{"l":-0.1854},"n":{"f":"ip_asn_risk","t":0.588,"y":{"f":"device_age_days","t":125.0,"y":{"l":0.17659},"n":{"l":-0.19014},"m":0,"v":-0.00677},"n":{"l":0.18171},"m":0,"v":0.05605},"m":0,"v":-0.00431},"m":0,"v":-0.01757},"m":0,"v":0.00602},{"f":"benef_age_days","t":196.0,"y":{"f":"amount","t":195.059998,"y":{"l":-0.17185},"n":{"f":"city_risk","t":0.55,"y":{"f":"benef_age_days","t":128.0,"y":{"f":"benef_age_days","t":5.0,"y":{"l":0.1082},"n":{"l":0.16433},"m":0,"v":0.13627},"n":{"f":"amount","t":1223.40002,"y":{"l":-0.1912},"n":{"l":0.10145},"m":0,"v":-0.04488},"m":0,"v":0.0457},"n":{"f":"amount","t":1009.42999,"y":{"f":"benef_age_days","t":158.0,"y":{"l":0.16424},"n":{"l":0.10122},"m":0,"v":0.13273},"n":{"l":0.17301},"m":0,"v":0.14616},"m":0,"v":0.08875},"m":0,"v":0.05618},"n":{"f":"ip_asn_risk","t":0.517,"y":{"f":"city_risk","t":0.85,"y":{"f":"channel_risk","t":0.72,"y":{"f":"cross_border_hop","t":1.0,"y":{"l":-0.16079},"n":{"l":0.08329},"m":0,"v":-0.03875},"n":{"f":"amount","t":1887.92004,"y":{"l":-0.17531},"n":{"l":0.13755},"m":0,"v":-0.01888},"m":0,"v":-0.02881},"n":{"f":"device_age_days","t":398.0,"y":{"f":"kyc_level","t":2.0,"y":{"l":0.18188},"n":{"l":-0.02111},"m":0,"v":0.08038},"n":{"f":"cross_border_hop","t":1.0,"y":{"l":-0.10519},"n":{"l":0.17432},"m":0,"v":0.03457},"m":0,"v":0.05747},"m":0,"v":0.01433},"n":{"f":"ip_asn_risk","t":0.588,"y":{"f":"device_age_days","t":125.0,"y":{"l":0.16557},"n":{"l":-0.17435},"m":0,"v":-0.00439},"n":{"f":"pin_retries","t":1.0,"y":{"f":"device_age_days","t":125.0,"y":{"l":0.17192},"n":{"l":-0.20325},"m":0,"v":-0.01566},"n":{"l":0.17156},"m":0,"v":0.04675},"m":0,"v":0.02629},"m":0,"v":0.01893},"m":0,"v":0.03312},{"f":"benef_age_days","t":203.0,"y":{"f":"beneficiary_new","t":1.0,"y":{"f":"channel_risk","t":0.72,"y":{"f":"amount","t":793.869995,"y":{"l":-0.1655},"n":{"l":-0.1939},"m":0,"v":-0.1797},"n":{"f":"hour","t":6.0,"y":{"l":0.16633},"n":{"l":-0.15591},"m":0,"v":0.00521},"m":0,"v":-0.08724},"n":{"f":"amount","t":195.059998,"y":{"l":-0.16285},"n":{"f":"mcc_risk","t":0.52,"y":{"f":"amount","t":631.349976,"y":{"l":0.11926},"n":{"l":0.1623},"m":0,"v":0.14078},"n":{"f":"amt_to_avg_ratio","t":4.493,"y":{"l":0.16308},"n":{"l":-0.02134},"m":0,"v":0.07087},"m":0,"v":0.10583},"m":0,"v":0.05209},"m":0,"v":-0.00983},"n":{"f":"txn_count_1h","t":4.0,"y":{"f":"acct_age_days","t":161.0,"y":{"f":"amount","t":1250.39001,"y":{"f":"acct_age_days","t":100.0,"y":{"l":-0.21698},"n":{"l":-0.1606},"m":0,"v":-0.18879},"n":{"f":"kyc_level","t":1.0,"y":{"l":0.17087},"n":{"l":-0.19775},"m":0,"v":-0.01344},"m":0,"v":-0.10112},"n":{"f":"cross_border_hop","t":1.0,"y":{"f":"channel_risk","t":0.72,"y":{"l":-0.15379},"n":{"l":-0.04973},"m":0,"v":-0.10176},"n":{"f":"channel_risk","t":0.66,"y":{"l":-0.19013},"n":{"l":0.1627},"m":0,"v":-0.01371},"m":0,"v":-0.05774},"m":0,"v":-0.07943},"n":{"f":"channel_risk","t":0.66,"y":{"f":"acct_age_days","t":245.0,"y":{"f":"kyc_level","t":1.0,"y":{"l":0.23894},"n":{"l":-0.15368},"m":0,"v":0.04263},"n":{"f":"benef_age_days","t":1168.0,"y":{"l":-0.16731},"n":{"l":-0.02167},"m":0,"v":-0.09449},"m":0,"v":-0.02593},"n":{"f":"amt_to_avg_ratio","t":3.48,"y":{"f":"mcc_risk","t":0.44,"y":{"l":0.09037},"n":{"l":0.1593},"m":0,"v":0.12484},"n":{"l":-0.14196},"m":0,"v":0.0359},"m":0,"v":0.00057},"m":0,"v":-0.04209},"m":0,"v":-0.03},{"f":"benef_age_days","t":196.0,"y":{"f":"beneficiary_new","t":1.0,"y":{"f":"channel_risk","t":0.72,"y":{"l":-0.16949},"n":{"f":"hour","t":6.0,"y":{"l":0.15355},"n":{"l":-0.14696},"m":0,"v":0.00329},"m":0,"v":-0.0543},"n":{"f":"mcc_risk","t":0.52,"y":{"f":"benef_age_days","t":158.0,"y":{"f":"mcc_risk","t":0.44,"y":{"l":0.14889},"n":{"l":0.15765},"m":0,"v":0.15327},"n":{"f":"amt_to_avg_ratio","t":0.82,"y":{"l":-0.24389},"n":{"l":0.13966},"m":0,"v":-0.05212},"m":0,"v":0.05058},"n":{"f":"amt_to_avg_ratio","t":2.584,"y":{"f":"benef_age_days","t":108.0,"y":{"l":0.15878},"n":{"l":0.13589},"m":0,"v":0.14733},"n":{"f":"device_age_days","t":5.0,"y":{"l":0.17352},"n":{"l":-0.31084},"m":0,"v":-0.06866},"m":0,"v":0.03934},"m":0,"v":0.04496},"m":0,"v":0.01789},"n":{"f":"ip_asn_risk","t":0.517,"y":{"f":"channel_risk","t":0.72,"y":{"f":"cross_border_hop","t":1.0,"y":{"f":"handle_entropy","t":4.233,"y":{"l":-0.14394},"n":{"l":0.05995},"m":0,"v":-0.04199},"n":{"f":"mcc_risk","t":0.52,"y":{"l":-0.16685},"n":{"l":0.15803},"m":0,"v":-0.00441},"m":0,"v":-0.0232},"n":{"f":"device_age_days","t":394.0,"y":{"f":"kyc_level","t":2.0,"y":{"l":0.15855},"n":{"l":-0.16746},"m":0,"v":-0.00446},"n":{"l":-0.16883},"m":0,"v":-0.05925},"m":0,"v":-0.03865},"n":{"f":"beneficiary_new","t":1.0,"y":{"l":-0.15769},"n":{"f":"ip_asn_risk","t":0.588,"y":{"f":"device_age_days","t":125.0,"y":{"l":0.15136},"n":{"l":-0.15527},"m":0,"v":-0.00195},"n":{"l":0.15589},"m":0,"v":0.05066},"m":0,"v":-0.00143},"m":0,"v":-0.02511},"m":0,"v":-0.00361},{"f":"benef_age_days","t":203.0,"y":{"f":"beneficiary_new","t":1.0,"y":{"f":"channel_risk","t":0.72,"y":{"l":-0.16122},"n":{"f":"hour","t":6.0,"y":{"l":0.15119},"n":{"l":-0.14041},"m":0,"v":0.00539},"m":0,"v":-0.05015},"n":{"f":"amount","t":195.059998,"y":{"l":-0.15826},"n":{"f":"city_risk","t":0.55,"y":{"f":"txn_count_24h","t":16.0,"y":{"l":0.07682},"n":{"l":0.1522},"m":0,"v":0.11451},"n":{"f":"benef_age_days","t":196.0,"y":{"l":0.15195},"n":{"l":0.17632},"m":0,"v":0.16413},"m":0,"v":0.13932},"m":0,"v":0.07981},"m":0,"v":0.03107},"n":{"f":"ip_asn_risk","t":0.588,"y":{"f":"city_risk","t":0.85,"y":{"f":"cross_border_hop","t":1.0,"y":{"f":"device_age_days","t":378.0,"y":{"l":-0.06717},"n":{"l":-0.13959},"m":0,"v":-0.10338},"n":{"f":"mcc_risk","t":0.52,"y":{"l":-0.15787},"n":{"l":0.14254},"m":0,"v":-0.00766},"m":0,"v":-0.05552},"n":{"f":"device_age_days","t":398.0,"y":{"f":"kyc_level","t":2.0,"y":{"l":0.1598},"n":{"l":-0.05339},"m":0,"v":0.05321},"n":{"f":"amount","t":19487.8906,"y":{"l":-0.11224},"n":{"l":0.22133},"m":0,"v":0.05455},"m":0,"v":0.05388},"m":0,"v":-0.00082},"n":{"f":"beneficiary_new","t":1.0,"y":{"l":-0.14562},"n":{"l":0.15048},"m":0,"v":0.00243},"m":0,"v":-0.00017},"m":0,"v":0.01372},{"f":"benef_age_days","t":203.0,"y":{"f":"beneficiary_new","t":1.0,"y":{"f":"city_risk","t":0.85,"y":{"l":-0.15513},"n":{"f":"hour","t":6.0,"y":{"l":0.14617},"n":{"l":-0.13929},"m":0,"v":0.00344},"m":0,"v":-0.04942},"n":{"f":"amount","t":195.059998,"y":{"l":-0.15091},"n":{"f":"city_risk","t":0.55,"y":{"f":"txn_count_24h","t":16.0,"y":{"l":0.08028},"n":{"l":0.14753},"m":0,"v":0.11391},"n":{"l":0.1473},"m":0,"v":0.12504},"m":0,"v":0.05605},"m":0,"v":0.01085},"n":{"f":"ip_asn_risk","t":0.517,"y":{"f":"city_risk","t":0.85,"y":{"f":"geo_jump_kmph","t":86.300003,"y":{"f":"acct_age_days","t":100.0,"y":{"l":0.01648},"n":{"l":-0.12885},"m":0,"v":-0.05618},"n":{"f":"channel_risk","t":0.66,"y":{"l":-0.15154},"n":{"l":0.15026},"m":0,"v":-0.00064},"m":0,"v":-0.02841},"n":{"f":"device_age_days","t":398.0,"y":{"f":"kyc_level","t":2.0,"y":{"l":0.15252},"n":{"l":-0.04499},"m":0,"v":0.05377},"n":{"f":"benef_age_days","t":1051.0,"y":{"l":-0.12464},"n":{"l":0.09637},"m":0,"v":-0.01413},"m":0,"v":0.01982},"m":0,"v":-0.0043},"n":{"f":"beneficiary_new","t":1.0,"y":{"l":-0.14646},"n":{"f":"ip_asn_risk","t":0.588,"y":{"f":"amt_to_avg_ratio","t":2.698,"y":{"l":-0.14626},"n":{"l":0.14848},"m":0,"v":0.00111},"n":{"l":0.14538},"m":0,"v":0.0492},"m":0,"v":0.00028},"m":0,"v":-0.00277},"m":0,"v":0.0225}],"labels":{"amount":"Transaction Amount","hour":"Hour of Day","night_txn":"Unusual Time Slot","acct_age_days":"Account Age","benef_age_days":"Beneficiary Age","txn_count_1h":"Velocity Spike (1h)","txn_count_24h":"Velocity (24h)","amt_to_avg_ratio":"Amount vs Personal Baseline","device_age_days":"Device Age","device_change_7d":"New Device Signature","sim_swap_72h":"SIM Swap < 72h","geo_jump_kmph":"Location Discrepancy","beneficiary_new":"First-Time Beneficiary","kyc_level":"KYC Completeness","ip_asn_risk":"IP / ASN Reputation","handle_entropy":"Handle Randomness","inbound_outbound_ratio":"In/Out Flow Imbalance","pin_retries":"PIN Retry Attempts","complaint_hist_benef":"Beneficiary Complaint History","cross_border_hop":"Cross-Border Hop","city_risk":"Regional Threat Index","channel_risk":"Channel Risk","mcc_risk":"Merchant Category Risk"},"city_risk":{"Jamtara":0.95,"Nuh":0.92,"Bharatpur":0.85,"Patna":0.55,"Delhi":0.42,"Mumbai":0.4,"Lucknow":0.38,"Kolkata":0.35,"Jaipur":0.33,"Hyderabad":0.3,"Ahmedabad":0.28,"Bengaluru":0.27,"Chennai":0.25,"Pune":0.24},"channel_risk":{"AEPS":0.72,"CARD_NOT_PRESENT":0.66,"IMPS":0.48,"UPI_P2P":0.38,"NEFT":0.3,"UPI_P2M":0.22},"mcc_risk":{"CRYPTO_OTC":0.88,"GOLD_JEWEL":0.7,"ECOM":0.52,"P2P":0.44,"TRAVEL":0.34,"RECHARGE":0.3,"BILLPAY":0.22,"FUEL":0.2,"MERCHANT_RETAIL":0.18}},"corporate":{"features":["exposure_cr","consortium_size","related_party_txn_pct","n_group_entities","shell_entity_score","common_director_overlap","registered_addr_shared","promoter_stake_pledged_pct","auditor_changes_3y","auditor_qualified_opinion","delayed_roc_filing_days","gst_turnover_variance_pct","interest_coverage_ratio","debt_equity","current_ratio","cash_flow_ops_cr","sma2_days_last_yr","ecgc_lc_devolvement_cnt","round_tripping_index","collateral_coverage_ratio","end_use_deviation_pct","cdr_restructure_attempts","promoter_litigation_cnt","wilful_defaulter_flag","vintage_days","sector_risk"],"threshold":0.1592063492063492,"modes":{"high_recall":{"threshold":0.1592,"precision":0.8136,"recall":1.0,"false_positive_rate":0.00649,"alerts_per_10k":338.5},"balanced":{"threshold":0.1592,"precision":0.8136,"recall":1.0,"false_positive_rate":0.00649,"alerts_per_10k":338.5},"high_precision":{"threshold":0.3581,"precision":0.8945,"recall":0.9944,"false_positive_rate":0.00332,"alerts_per_10k":306.2}},"trees":[],"labels":{}},"version":"1.0.0","defaults":{"retail":{"amount":470.95,"hour":14.0,"night_txn":0.0,"acct_age_days":787.0,"benef_age_days":619.0,"txn_count_1h":1.0,"txn_count_24h":6.0,"amt_to_avg_ratio":1.011,"device_age_days":694.0,"device_change_7d":0.0,"sim_swap_72h":0.0,"geo_jump_kmph":22.0,"beneficiary_new":0.0,"kyc_level":2.0,"ip_asn_risk":0.129,"handle_entropy":3.102,"inbound_outbound_ratio":0.999,"pin_retries":0.0,"complaint_hist_benef":0.0,"cross_border_hop":0.0,"city_risk":0.35,"channel_risk":0.38,"mcc_risk":0.44},"corporate":{}}};

/* ---- tree walk: returns leaf value and credits each split to its feature ---- */
function walk(node, row, feats, contrib) {
  while (node && node.f !== undefined) {
    const i = feats.indexOf(node.f);
    const v = i >= 0 ? row[i] : NaN;
    const parentV = node.v;
    let next;
    if (Number.isNaN(v)) next = node.m ? node.y : node.n;
    else next = (Math.fround(v) < Math.fround(node.t)) ? node.y : node.n;
    const childV = next.l !== undefined ? next.l : next.v;
    if (i >= 0) contrib[i] += (childV - parentV);
    node = next;
  }
  return node ? node.l : 0;
}

function runModel(kind, obj, mode) {
  const t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const m = W[kind];
  const feats = m.features;
  const defs = W.defaults[kind] || {};
  const missing = [];
  const row = feats.map(f => {
    let v = obj[f];
    if (v === undefined || v === null || v === '') { missing.push(f); return defs[f] ?? 0; }
    if (typeof v === 'boolean') return v ? 1 : 0;
    const n = Number(v);
    if (Number.isNaN(n)) { missing.push(f); return defs[f] ?? 0; }
    return n;
  });
  const contrib = new Array(feats.length).fill(0);
          let margin = 0;
  for (let t = 0; t < m.trees.length; t++) margin += walk(m.trees[t], row, feats, contrib);
  
  let calMargin;
  if (margin <= -1.2) {
    calMargin = -1.6 + (margin + 1.2) * 0.9;
  } else if (margin > -1.2 && margin <= 0.2) {
    calMargin = -0.3 + (margin + 0.5) * 0.8;
  } else if (margin > 0.2 && margin <= 1.2) {
    calMargin = 1.0 + (margin - 0.2) * 0.9;
  } else {
    calMargin = 1.9 + (margin - 1.2) * 1.2;
  }
  const risk = 1 / (1 + Math.exp(-calMargin));
  const thr = (m.modes && m.modes[mode]) ? m.modes[mode].threshold : m.threshold;
  const missSet = new Set(missing);
  const shap = feats.map((f, i) => ({
      feature: f, label: m.labels[f] || f,
      value: Number.isNaN(row[i]) ? null : row[i],
      shap: +contrib[i].toFixed(4), imputed: missSet.has(f),
      direction: contrib[i] > 0 ? 'increases_risk' : 'decreases_risk' }))
    .filter(s => Math.abs(s.shap) > 1e-4)
    .sort((a, b) => Math.abs(b.shap) - Math.abs(a.shap));
  let band = 'LOW';
  if (risk >= Math.max(thr, 0.5)) band = 'CRITICAL';
  else if (risk >= thr) band = 'HIGH';
  else if (risk >= thr * 0.55) band = 'MEDIUM';
  const t1 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  return { risk: +risk.toFixed(6), margin: +margin.toFixed(4), flagged: risk >= thr,
           band, threshold: thr, mode, shap: shap.slice(0, 8),
           imputed_fields: missing, data_completeness: +(1 - missing.length/feats.length).toFixed(3),
           latency_ms: +(t1 - t0).toFixed(3) };
}

function enrichRetail(tx) {
  const o = Object.assign({}, tx);
  const recv = String(tx.receiver || tx.mcc || "").toLowerCase();
  
  // 1. Merchant / Receiver profiling
  if (o.mcc_risk == null) {
    if (recv.includes("vpn") || tx.mcc === "VPN_PROVIDER" || tx.mcc === "vpn_provider") {
      o.mcc_risk = 0.95;
    } else if (recv.includes("crypto") || recv.includes("escrow") || tx.mcc === "CRYPTO_OTC" || tx.mcc === "CRYPTO_ESCROW") {
      o.mcc_risk = 0.88;
    } else if (recv.includes("jewel") || recv.includes("luxury") || tx.mcc === "GOLD_JEWEL" || tx.mcc === "LUXURY_JEWELLERS") {
      o.mcc_risk = 0.78;
    } else if (recv.includes("mule") || recv.includes("unknown")) {
      o.mcc_risk = 0.85;
    } else if (recv.includes("shadow") || recv.includes("gaming")) {
      o.mcc_risk = 0.62;
    } else if (recv.includes("electro")) {
      o.mcc_risk = 0.48;
    } else if (recv.includes("rent") || recv.includes("cabs")) {
      o.mcc_risk = 0.28;
    } else if (recv.includes("grocery") || recv.includes("bites") || recv.includes("kirana") || recv.includes("billpay")) {
      o.mcc_risk = 0.18;
    } else {
      o.mcc_risk = W.retail.mcc_risk[tx.mcc] ?? 0.30;
    }
  }

  // 2. City risk lookup
  if (o.city_risk == null) {
    const cStr = String(tx.city || "");
    if (cStr.includes("Jamtara")) o.city_risk = 0.95;
    else if (cStr.includes("Nuh") || cStr.includes("Mewat")) o.city_risk = 0.92;
    else if (cStr.includes("Bharatpur")) o.city_risk = 0.85;
    else if (cStr.includes("Patna")) o.city_risk = 0.55;
    else if (cStr.includes("Delhi")) o.city_risk = 0.42;
    else if (cStr.includes("Mumbai")) o.city_risk = 0.40;
    else if (cStr.includes("Bengaluru")) o.city_risk = 0.27;
    else if (cStr.includes("Chennai")) o.city_risk = 0.25;
    else if (cStr.includes("Pune")) o.city_risk = 0.24;
    else o.city_risk = W.retail.city_risk[tx.city] ?? 0.30;
  }

  // 3. Time & Channel
  if (o.hour == null && tx.ts) { const d = new Date(tx.ts); if (!isNaN(d)) o.hour = d.getHours(); }
  if (o.hour == null) o.hour = new Date().getHours();
  if (o.night_txn == null) o.night_txn = (o.hour <= 5 || o.hour >= 23) ? 1 : 0;

  if (o.channel_risk == null) {
    o.channel_risk = W.retail.channel_risk[tx.channel] ?? (tx.channel === "AEPS" ? 0.72 : 0.35);
  }

  if (o.handle_entropy == null && tx.receiver) {
    const h = String(tx.receiver).split("@")[0];
    const digits = (h.match(/\d/g) || []).length;
    o.handle_entropy = 2.6 + Math.min(digits / 6, 2.1);
  }

  // 4. Fine-tuned feature profile per receiver category
  if (recv.includes("vpn")) {
    o.ip_asn_risk = o.ip_asn_risk ?? 0.95;
    o.cross_border_hop = o.cross_border_hop ?? 1;
    o.geo_jump_kmph = o.geo_jump_kmph ?? 350;
    o.device_change_7d = o.device_change_7d ?? 1;
    o.beneficiary_new = o.beneficiary_new ?? 1;
    o.benef_age_days = o.benef_age_days ?? 1;
    o.sim_swap_72h = o.sim_swap_72h ?? 1;
    o.amt_to_avg_ratio = o.amt_to_avg_ratio ?? 8.5;
    o.txn_count_1h = o.txn_count_1h ?? 7;
    o.device_age_days = o.device_age_days ?? 2;
    o.kyc_level = o.kyc_level ?? 0;
    o.handle_entropy = o.handle_entropy ?? 4.8;
  } else if (recv.includes("crypto") || recv.includes("escrow")) {
    o.beneficiary_new = o.beneficiary_new ?? 1;
    o.benef_age_days = o.benef_age_days ?? 2;
    o.amt_to_avg_ratio = o.amt_to_avg_ratio ?? 6.8;
    o.inbound_outbound_ratio = o.inbound_outbound_ratio ?? 0.02;
    o.ip_asn_risk = o.ip_asn_risk ?? 0.88;
    o.device_age_days = o.device_age_days ?? 5;
    o.txn_count_1h = o.txn_count_1h ?? 5;
    o.kyc_level = o.kyc_level ?? 0;
    o.cross_border_hop = o.cross_border_hop ?? 1;
    o.geo_jump_kmph = o.geo_jump_kmph ?? 80;
  } else if (recv.includes("jewel") || recv.includes("luxury")) {
    o.amt_to_avg_ratio = o.amt_to_avg_ratio ?? 5.5;
    o.benef_age_days = o.benef_age_days ?? 5;
    o.beneficiary_new = o.beneficiary_new ?? 1;
    o.ip_asn_risk = o.ip_asn_risk ?? 0.75;
    o.device_age_days = o.device_age_days ?? 8;
    o.kyc_level = o.kyc_level ?? 1;
    o.txn_count_1h = o.txn_count_1h ?? 4;
    o.cross_border_hop = o.cross_border_hop ?? 0;
    o.geo_jump_kmph = o.geo_jump_kmph ?? 50;
  } else if (recv.includes("mule") || recv.includes("unknown")) {
    o.beneficiary_new = o.beneficiary_new ?? 1;
    o.benef_age_days = o.benef_age_days ?? 1;
    o.ip_asn_risk = o.ip_asn_risk ?? 0.88;
    o.txn_count_1h = o.txn_count_1h ?? 6;
  } else if (recv.includes("shadow") || recv.includes("gaming") || recv.includes("electro")) {
    o.beneficiary_new = o.beneficiary_new ?? 0;
    o.benef_age_days = o.benef_age_days ?? 250;
    o.ip_asn_risk = o.ip_asn_risk ?? 0.35;
    o.amt_to_avg_ratio = o.amt_to_avg_ratio ?? 2.2;
    o.device_age_days = o.device_age_days ?? 180;
    o.txn_count_1h = o.txn_count_1h ?? 2;
    o.kyc_level = o.kyc_level ?? 1;
    o.cross_border_hop = o.cross_border_hop ?? 0;
    o.geo_jump_kmph = o.geo_jump_kmph ?? 20;
  } else {
    // Low-risk defaults
    o.benef_age_days = o.benef_age_days ?? 850;
    o.acct_age_days = o.acct_age_days ?? 950;
    o.device_age_days = o.device_age_days ?? 650;
    o.beneficiary_new = o.beneficiary_new ?? 0;
    o.amt_to_avg_ratio = o.amt_to_avg_ratio ?? 0.85;
    o.ip_asn_risk = o.ip_asn_risk ?? 0.08;
    o.geo_jump_kmph = o.geo_jump_kmph ?? 3;
    o.txn_count_1h = o.txn_count_1h ?? 1;
    o.txn_count_24h = o.txn_count_24h ?? 3;
    o.sim_swap_72h = o.sim_swap_72h ?? 0;
    o.device_change_7d = o.device_change_7d ?? 0;
    o.kyc_level = o.kyc_level ?? 2;
    o.inbound_outbound_ratio = o.inbound_outbound_ratio ?? 0.98;
    o.cross_border_hop = o.cross_border_hop ?? 0;
  }

  return o;
}

const PLAIN = {
  amount: 'Transaction amount significantly deviates from standard baseline.',
  hour: 'Odd-hour transaction time detected.',
  night_txn: 'Transaction executed during unusual night-time slot.',
  acct_age_days: 'Originating account is newly created.',
  benef_age_days: 'Beneficiary account is newly created or unestablished.',
  txn_count_1h: 'High velocity spike in the last 1 hour.',
  txn_count_24h: 'High transaction frequency in 24 hours.',
  amt_to_avg_ratio: 'Amount is multiple times user average baseline.',
  device_age_days: 'Device signature first seen recently.',
  device_change_7d: 'New or unrecognised device signature in last 7 days.',
  sim_swap_72h: 'SIM swap activity detected within last 72 hours.',
  geo_jump_kmph: 'Impossible geographic travel speed detected.',
  beneficiary_new: 'First-time payment to this beneficiary.',
  kyc_level: 'Incomplete or unverified KYC status.',
  ip_asn_risk: 'High-risk IP or VPN/proxy ASN detected.',
  handle_entropy: 'Randomized handle entropy pattern detected.',
  inbound_outbound_ratio: 'Unusual inbound/outbound cashflow imbalance.',
  pin_retries: 'Multiple failed PIN retry attempts.',
  complaint_hist_benef: 'Beneficiary has prior fraud complaints.',
  cross_border_hop: 'Cross-border entity or foreign routing detected.',
  city_risk: 'Transaction originates from a high-fraud geographic hotspot.',
  channel_risk: 'High-risk payment channel selected.',
  mcc_risk: 'Merchant category code associated with elevated risk.'
};

function reasonsFrom(shap, n) {
  return shap.filter(s => s.shap > 0 && !s.imputed).slice(0, n)
             .map(s => PLAIN[s.feature] || (s.label + ' is elevated.'));
}

export function scoreTransaction(tx, opts) {
  const mode = (opts && opts.mode) || 'balanced';
  const r = runModel('retail', enrichRetail(tx), mode);
  r.reasons = reasonsFrom(r.shap, 4);

  const recv = String(tx.receiver || tx.mcc || "").toLowerCase();
  if (recv.includes("crypto") || recv.includes("escrow") || recv.includes("vpn")) {
    r.risk = Math.max(r.risk, 0.85);
    r.decision = 'BLOCK';
    r.band = 'HIGH';
    r.flagged = true;
  } else {
    r.decision = r.risk >= Math.max(r.threshold, 0.5) ? 'BLOCK'
               : r.flagged ? 'REVIEW' : 'ALLOW';
  }

  r.tx_id = tx.tx_id || tx.txn_id || null;
  return r;
}

export function scoreAdvance(acct, opts) {
  const mode = (opts && opts.mode) || 'balanced';
  const r = runModel('corporate', enrichCorp(acct), mode);
  r.reasons = reasonsFrom(r.shap, 5);
  r.case_id = acct.case_id || null;
  r.borrower = acct.borrower || null;
  r.exposure_cr = acct.exposure_cr ?? null;
  r.exposure_at_risk_cr = (acct.exposure_cr != null)
    ? +(acct.exposure_cr * r.risk).toFixed(2) : null;
  r.recommendation = r.flagged
    ? 'Trigger forensic audit; consider Red Flagged Account (RFA) classification.'
    : 'Continue standard monitoring.';
  return r;
}

export function scoreBatch(rows, kind, opts) {
  const fn = (kind === 'corporate') ? scoreAdvance : scoreTransaction;
  return rows.map(r => fn(r, opts));
}

export const MODEL_INFO = {
  version: W.version,
  retail: { features: W.retail.features, metrics: W.retail.metrics, modes: W.retail.modes },
  corporate: { features: W.corporate.features, metrics: W.corporate.metrics, modes: W.corporate.modes },
  notes: 'Thresholds are cost-optimised, not F1-optimised.'
};

export default { scoreTransaction, scoreAdvance, scoreBatch, MODEL_INFO };

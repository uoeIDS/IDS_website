// Get the ids associated with links (e.g. <a id="people">People</a>)
// and then assign them to a variable

// Webpage Links ---------------------------------------------------------------------------------------------------
try {document.getElementById('assessments').href = "/assessments";} catch { };		// link to the assessments page
try {document.getElementById('homework').href = "/assessments/homework";} catch { };		// link to the homework page
try {document.getElementById('inclasstest').href = "/assessments/inclasstest";} catch { };		// link to the inclasstest page
try {document.getElementById('projectEND').href = "/assessments/project";} catch { };		// link to the homework page

try {document.getElementById('errata').href = "/errata";} catch { };
try {document.getElementById('components').href = "/components";} catch { };		// link to the help page
try {document.getElementById('help').href = "/help";} catch { };					// link to the help page
try {document.getElementById('people').href = "/people";} catch { };				// link to the people page
try {document.getElementById('policies').href = "/policies";} catch { };			// link to the policies page
try {document.getElementById('resources').href = "/resources";} catch { };			// link to the resources page
try {document.getElementById('tags').href = "/tags";} catch { };					// link to the tags page

try {document.getElementById('troubleshoot').href = "/troubleshoot";} catch { };	// link to the troubleshoot page
try {document.getElementById('troubleshoot2').href = "/troubleshoot";} catch { };	// link to the troubleshoot page
try {document.getElementById('GitHubSetup').href = "/troubleshoot/setup/github";} catch { };	// link to github setup
try {document.getElementById('GitHubSetup2').href = "/troubleshoot/setup/github";} catch { };	// link to github setup
try {document.getElementById('RStudioSetup').href = "/troubleshoot/setup/rstudio";} catch { };	// link to github setup
try {document.getElementById('ZoomSetup').href = "/troubleshoot/setup/zoomsetup";} catch { };	// link to github setup
try {document.getElementById('RepoHelp').href = "/troubleshoot/trouble/repos";} catch { };
try {document.getElementById('ZoomHelp').href = "/troubleshoot/trouble/zoom";} catch { };
try {document.getElementById('ExerciseHelp').href = "/troubleshoot/trouble/exercises";} catch { };
try {document.getElementById('OpeningaProject').href = "/troubleshoot/setup/github/#set-up-a-github-repository-for-coursework";} catch { };
try {document.getElementById('PiazzaHelp').href = "/troubleshoot/setup/piazza";} catch { };
try {document.getElementById('Error1').href = "/error";} catch { };
try {document.getElementById('Error2').href = "/error";} catch { };
try {document.getElementById('Error3').href = "/error";} catch { };
try {document.getElementById('Error4').href = "/error";} catch { };


try {document.getElementById('SoMTechnology').href = "https://teaching.maths.ed.ac.uk/undergraduate/studies/equipment";} catch { };
try {document.getElementById('ISBorrowLaptops').href = "https://www.ed.ac.uk/information-services/library-museum-gallery/using-library/borrowing-a-book/borrowing-laptops";} catch { };


/*
// Videos --(2020/21 & 2021/22 - Online videos, no longer in use) ----------------------------------------------------
// YouTube & Media Hopper video created by Mine Çetinkaya-Rundel for 2020/21 online course (due to covid)
// School of Maths does not have admin/editorial control over videos, which would be required for 
// changes in course structure/content. Thus Videos are no longer used.


try {document.getElementById("playlistmh").href = "https://media.ed.ac.uk/playlist/dedicated/1_p6bmjbvr/";} catch { };	// link to the mediahopper page
try {document.getElementById('playlistyt').href = "https://youtube.com/playlist?list=PLPpngierSrQQXWJYxcejlR-DI2YSp0gD2";} catch { };	// link to the youtube playlist

// week 1 lecture 0
try {document.getElementById("W1L0YT").href = "https://youtu.be/GNslnHoxTDQ";} catch { };	// youtube
try {document.getElementById("W1L0MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Meet+the+course+team/1_gp0oql9q";} catch { };	// mediahopper
// week 1 lecture 1
try {document.getElementById("W1L1YT").href = "https://youtu.be/I77g94x_GkA";} catch { };	// youtube
try {document.getElementById("W1L1MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+01+-+01+-+Welcome+to+IDS%21+%282021%29/1_2scjcuks";} catch { };	// mediahopper
try {document.getElementById("W1L1S").href = "https://ids-s1-21.github.io/slides/week-01/w1-d01-welcome/w1-d01-welcome.html";} catch { };		// slides
// week 1 lecture 2
try {document.getElementById("W1L2YT").href = "https://youtu.be/27UoOK-HLsU";} catch { };	// youtube
try {document.getElementById("W1L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+01+-+02+-+AEA+First+dataviz+%282021%29/1_hfrw4yrk";} catch { };	// mediahopper
try {document.getElementById("W1L2S").href = "https://ids-s1-21.github.io/slides/week-01/w1-d02-your-turn-unvotes-covid/w1-d02-your-turn-unvotes-covid.html";} catch { };		// slides
// week 1 lecture 3
try {document.getElementById("W1L3YT").href = "https://youtu.be/yjcM0bbeV3E";} catch { };	// youtube
try {document.getElementById("W1L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+01+-+03+-+Course+information+%282021%29/1_wtj0free";} catch { };	// mediahopper
try {document.getElementById("W1L3S").href = "https://ids-s1-21.github.io/slides/week-01/w1-d03-course-information/w1-d03-course-information.html";} catch { };		// slides
// week 1 lecture 4
try {document.getElementById("W1L4YT").href = "https://youtu.be/NONamIcq93Y";} catch { };	// youtube
try {document.getElementById("W1L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+01+-+04+-+Meet+the+toolkitA+Course+operation+%282021%29/1_t8lnmcmb";} catch { };	// mediahopper
try {document.getElementById("W1L4S").href = "https://ids-s1-21.github.io/slides/week-01/w1-d04-toolkit-course/w1-d04-toolkit-course.html";} catch { };		// slides
// week 1 lecture 5
try {document.getElementById("W1L5YT").href = "https://youtu.be/mTAZLFcpnLI";} catch { };	// youtube
try {document.getElementById("W1L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+01+-+05+-+Meet+the+toolkitA+Programming/1_pbi0vuko";} catch { };	// mediahopper
try {document.getElementById("W1L5S").href = "https://ids-s1-21.github.io/slides/week-01/w1-d05-toolkit-r/w1-d05-toolkit-r.html";} catch { };		// slides
// week 1 lecture 6
try {document.getElementById("W1L6YT").href = "https://youtu.be/124DQasLyNQ";} catch { };	// youtube
try {document.getElementById("W1L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+01+-+06+-+Meet+the+toolkitA+Version+control+and+collaboration/1_e2snrdxn";} catch { };	// mediahopper
try {document.getElementById("W1L6S").href = "https://ids-s1-21.github.io/slides/week-01/w1-d06-toolkit-git/w1-d06-toolkit-git.html";} catch { };		// slides

// week 2 lecture 1
try {document.getElementById("W2L1YT").href = "https://youtu.be/5pK4wQHy7Jc";} catch { };	// youtube
try {document.getElementById("W2L1MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+02+-+01+-+Keeping+Up+with+IDS/1_fot836so";} catch { };	// mediahopper

// week 2 lecture 2
try {document.getElementById("W2L2YT").href = "https://www.youtube.com/watch?v=FddF4b_GuTI&ab_channel=Mine%C3%87etinkaya-Rundel";} catch { };	// youtube
try {document.getElementById("W2L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+2+-+02+-+Data+and+visualisation/1_4lhhe9i5";} catch { };	// mediahopper
try {document.getElementById("W2L2S").href = "https://ids-s1-21.github.io/slides/week-02/w2-d02-data-viz/w2-d02-data-viz.html";} catch { };		// slides

// week 2 lecture 3
try {document.getElementById("W2L3YT").href = "https://www.youtube.com/watch?v=s2NF2J36ljE&ab_channel=Mine%C3%87etinkaya-Rundel";} catch { };	// youtube
try {document.getElementById("W2L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+02+-+03+-+Visualising+data+with+ggplot2/1_nhkjgruh";} catch { };	// mediahopper
try {document.getElementById("W2L3S").href = "https://ids-s1-21.github.io/slides/week-02/w2-d03-ggplot2/w2-d03-ggplot2.html";} catch { };		// slides

// week 2 lecture 4
try {document.getElementById("W2L4YT").href = "https://youtu.be/waBabVTI8ec";} catch { };	// youtube
try {document.getElementById("W2L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+2+-+04+-+Visualising+numerical+data/1_po2ufyev";} catch { };	// mediahopper
try {document.getElementById("W2L4S").href = "https://ids-s1-21.github.io/slides/week-02/w2-d04-viz-num/w2-d04-viz-num.html";} catch { };		// slides

// week 2 lecture 5
try {document.getElementById("W2L5YT").href = "https://www.youtube.com/watch?v=21h3rEO8k2E&ab_channel=Mine%C3%87etinkaya-Rundel";} catch { };	// youtube
try {document.getElementById("W2L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+02+-+05+-+Visualising+categorical+data/1_cibb29fc";} catch { };	// mediahopper
try {document.getElementById("W2L5S").href = "https://ids-s1-21.github.io/slides/week-02/w2-d05-viz-cat/w2-d05-viz-cat.html";} catch { };		// slides

// week 2 lecture 6
try {document.getElementById("W2L6YT").href = "https://www.youtube.com/watch?v=3UaLPtCKkXQ&ab_channel=Mine%C3%87etinkaya-Rundel";} catch { };	// youtube
try {document.getElementById("W2L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+02+-+06+-+AEA+StarWars+%2B+Dataviz/1_httcg4wa";} catch { };	// mediahopper

// week 3 lecture 1
try {document.getElementById("W3L1YT").href = "https://youtu.be/HZDlSk3y9mQ";} catch { };	// youtube
try {document.getElementById("W3L1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+03+-+01-+Keeping+up+with+IDS/1_fwup6qul";} catch { };	// mediahopper
try {document.getElementById("W3L1S").href = "https://ids-s1-21.github.io/slides/week-03/w3-d01-kuwids-alex/w3-d01-kuwids-alex.html#1";} catch { };		// slides

// week 3 lecture 2
try {document.getElementById("W3L2YT").href = "https://youtu.be/Ux85eR3h9hw";} catch { };	// youtube
try {document.getElementById("W3L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+03+-+02+-+Tidy+data/1_lc61ottc";} catch { };	// mediahopper
try {document.getElementById("W3L2S").href = "https://ids-s1-21.github.io/slides/week-03/w3-d02-tidy-data/w3-d02-tidy-data.html#1";} catch { };		// slides

// week 3 lecture 3
try {document.getElementById("W3L3YT").href = "https://youtu.be/ZCaYBES_VEk";} catch { };	// youtube
try {document.getElementById("W3L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+03+-+03+-+Grammar+of+data+wrangling/1_meyz4shf";} catch { };	// mediahopper
try {document.getElementById("W3L3S").href = "https://ids-s1-21.github.io/slides/week-03/w3-d03-grammar-wrangle/w3-d03-grammar-wrangle.html#1";} catch { };		// slides

// week 3 lecture 4
try {document.getElementById("W3L4YT").href = "https://youtu.be/0229Uq2hkJo";} catch { };	// youtube
try {document.getElementById("W3L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+03+-+04+-+Working+with+a+single+data+frame/1_bismxagl";} catch { };	// mediahopper
try {document.getElementById("W3L4S").href = "https://ids-s1-21.github.io/slides/week-03/w3-d04-single-df/w3-d04-single-df.html#1";} catch { };		// slides

// week 3 lecture 5
try {document.getElementById("W3L5YT").href = "https://youtu.be/VdV5ABsaf5Y";} catch { };	// youtube
try {document.getElementById("W3L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+03+-+05+-+Working+with+multiple+data+frames/1_pz5t7dhx";} catch { };	// mediahopper
try {document.getElementById("W3L5S").href = "https://ids-s1-21.github.io/slides/week-03/w3-d05-multi-df/w3-d05-multi-df.html#1";} catch { };		// slides

// week 3 lecture 6
try {document.getElementById("W3L6YT").href = "https://youtu.be/x3KM5uxaFdI";} catch { };	// youtube
try {document.getElementById("W3L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+03+-+06+-+Tidying+data/1_wa4tmotd";} catch { };	// mediahopper
try {document.getElementById("W3L6S").href = "https://ids-s1-21.github.io/slides/week-03/w3-d06-tidying/w3-d06-tidying.html#1";} catch { };		// slides

// week 3 lecture 7
try {document.getElementById("W3L7YT").href = "https://youtu.be/BXlOd4EYQrI";} catch { };	// youtube
try {document.getElementById("W3L7MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+03+-+07+-+AEA+Hotels+%2B+Data+wrangling/1_nua37qzj";} catch { };	// mediahopper

// week 4 lecture 1
try {document.getElementById("W4L1YT").href = "https://youtu.be/7jHFuUOUmVU";} catch { };	// youtube
try {document.getElementById("W4L1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+04+-+01+-+Keeping+up+with+IDS/1_fdakkg2g";} catch { };	// mediahopper

// week 4 lecture 2
try {document.getElementById("W4L2YT").href = "https://youtu.be/WsxLbtWbEfc";} catch { };	// youtube
try {document.getElementById("W4L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+04+-+02+-+Data+types/1_jntflzlb";} catch { };	// mediahopper
try {document.getElementById("W4L2S").href = "https://ids-s1-21.github.io/slides/week-04/w4-d02-data-types/w4-d02-data-types.html#1";} catch { };	// slides

// week 4 lecture 3
try {document.getElementById("W4L3YT").href = "https://youtu.be/dozvSVQcqqg";} catch { };	// youtube
try {document.getElementById("W4L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+04+-+03+-+Data+classes/1_jtl24uhw";} catch { };	// mediahopper
try {document.getElementById("W4L3S").href = "https://ids-s1-21.github.io/slides/week-04/w4-d03-data-classes/w4-d03-data-classes.html#1";} catch { };	// slides

// week 4 lecture 4a
try {document.getElementById("W4L4aYT").href = "https://youtu.be/tIMaRYiuEFA";} catch { };	// youtube
try {document.getElementById("W4L4aMH").href = "https://media.ed.ac.uk/media/IDS+-+Week+04+-+04+-+Importing+data/1_ok0qzxns";} catch { };	// mediahopper
try {document.getElementById("W4L4aS").href = "https://ids-s1-21.github.io/slides/week-04/w4-d04a-data-import/w4-d04-data-import.html#1";} catch { };	// slides

// week 4 lecture 4b
try {document.getElementById("W4L4bYT").href = "https://youtu.be/hJt7ehKYMMI";} catch { };	// youtube
try {document.getElementById("W4L4bMH").href = "https://media.ed.ac.uk/media/IDS+-+Week+04+-04b+-+Importing+through+the+GUI/1_cehpsamf";} catch { };	// mediahopper
try {document.getElementById("W4L4bS").href = "https://ids-s1-21.github.io/slides/week-04/w4-d04b-import-through-GUI/w4-d04-import-through-GUI.html#1";} catch { };	// slides

// week 4 lecture 5
try {document.getElementById("W4L5YT").href = "https://youtu.be/O8qxV3N4D5Q";} catch { };	// youtube
try {document.getElementById("W4L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+05+-+05+-+Recoding+data/1_z5y3wha1";} catch { };	// mediahopper
try {document.getElementById("W4L5S").href = "https://ids-s1-21.github.io/slides/week-04/w4-d05-data-recode/w4-d05-data-recode.html#1";} catch { };	// slides

// week 4 lecture 6
try {document.getElementById("W4L6YT").href = "https://youtu.be/sByadx_cgDc";} catch { };	// youtube
try {document.getElementById("W4L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+04+-+06+-+AEA+Hotels+%2B+data+types/1_tica8os5";} catch { };	// mediahopper

// week 4 lecture 7
try {document.getElementById("W4L7YT").href = "https://youtu.be/2vA6qizYnM8";} catch { };	// youtube
try {document.getElementById("W4L7MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+04+-+07+-+AEA+Nobels+%26+sales+%2B+Data+import/1_1jkr2qy3";} catch { };	// mediahopper

// week 5 lecture 1
try {document.getElementById("W5L1YT").href = "https://youtu.be/mM1mLMwRJpw";} catch { };	// youtube
try {document.getElementById("W5L1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+05+-+01+-+Keeping+up+with+IDS/1_igf5tgxi";} catch { };	// mediahopper
try {document.getElementById("W5L1S").href = "https://ids-s1-21.github.io/slides/week-05/w5-d01-kuwids-alex/w5-d01-kuwids-alex.html#1";} catch { };	// slides

// week 5 lecture 2
try {document.getElementById("W5L2YT").href = "https://youtu.be/ZrifrBvFWgg";} catch { };	// youtube
try {document.getElementById("W5L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+05+-+02+-+Tips+for+effective+data+visualisation/1_nq2p4uwj";} catch { };	// mediahopper
try {document.getElementById("W5L2S").href = "https://ids-s1-21.github.io/slides/week-05/w5-d02-effective-dataviz/w5-d02-effective-dataviz.html#1";} catch { };	// slides

// week 5 lecture 3
try {document.getElementById("W5L3YT").href = "https://youtu.be/aPqnkcn13kQ";} catch { };	// youtube
try {document.getElementById("W5L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+05+-+03+-+AEA+Brexit+%2B+Telling+stories+with+dataviz/1_nnk2adiq";} catch { };	// mediahopper

// week 5 lecture 4
try {document.getElementById("W5L4YT").href = "https://youtu.be/WnMzTBrZDcc";} catch { };	// youtube
try {document.getElementById("W5L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+05+-+04+-+Scientific+studies+and+confounding/1_jl56u875";} catch { };	// mediahopper
try {document.getElementById("W5L4S").href = "https://ids-s1-21.github.io/slides/week-05/w5-d04-studies-confounding/w5-d04-studies-confounding.html#1";} catch { };	// slides

// week 5 lecture 5
try {document.getElementById("W5L5YT").href = "https://youtu.be/sdas62v0iJU";} catch { };	// youtube
try {document.getElementById("W5L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+05+-+05+-+Simpson%27s+paradox/1_ky0tnzpi";} catch { };	// mediahopper
try {document.getElementById("W5L5S").href = "https://ids-s1-21.github.io/slides/week-05/w5-d05-simpsons-paradox/w5-d05-simpsons-paradox.html#1";} catch { };	// slides

// week 5 lecture 6
try {document.getElementById("W5L6YT").href = "https://youtu.be/b9lSW0kyqBg";} catch { };	// youtube
try {document.getElementById("W5L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+05+-+06+-+Doing+data+science/1_lja4qg0p";} catch { };	// mediahopper
try {document.getElementById("W5L6S").href = "https://ids-s1-21.github.io/slides/week-05/w5-d06-doing-data-science/w5-d06-doing-data-science.html#1";} catch { };	// slides

// week 6 lecture 1
try {document.getElementById("W6L1YT").href = "https://youtu.be/KYafc6saa4I";} catch { };	// youtube
try {document.getElementById("W6L1MH").href = "https://media.ed.ac.uk/media/t/1_61zpbak2";} catch { };	// mediahopper

// week 6 lecture 2
try {document.getElementById("W6L2YT").href = "https://youtu.be/99Hkmfb2i80";} catch { };	// youtube
try {document.getElementById("W6L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+06+-+02+-+Web+scraping/1_vxsk6ib7";} catch { };	// mediahopper
try {document.getElementById("W6L2S").href = "https://ids-s1-21.github.io/slides/week-06/w6-d02-web-scrape/w6-d02-scrape.html#1";} catch { };	// slides

// week 6 lecture 3
try {document.getElementById("W6L3YT").href = "https://youtu.be/YmKULNLsDsU";} catch { };	// youtube
try {document.getElementById("W6L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+06+-+03+-+Scraping+IMDB+Top+250/1_5qf90v3o";} catch { };	// mediahopper
try {document.getElementById("W6L3S").href = "https://ids-s1-21.github.io/slides/week-06/w6-d03-top-250-imdb/w6-d03-top-250-imdb.html#1";} catch { };	// slides

// week 6 lecture 4
try {document.getElementById("W6L4YT").href = "https://youtu.be/LONRJHMvSyU";} catch { };	// youtube
try {document.getElementById("W6L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+06+-+04+-+Web+scraping+considerations/1_brmywhm0";} catch { };	// mediahopper
try {document.getElementById("W6L4S").href = "https://ids-s1-21.github.io/slides/week-06/w6-d04-considerations/w6-d04-considerations.html#1";} catch { };	// slides

// week 6 lecture 5
try {document.getElementById("W6L5YT").href = "https://youtu.be/PetWV5g1Xsc";} catch { };	// youtube
try {document.getElementById("W6L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+06+-+05+-+AEA+IMDB+%2B+Web+scraping/1_sia7s04u";} catch { };	// mediahopper

// week 6 lecture 6
try {document.getElementById("W6L6YT").href = "https://youtu.be/6KWlPhPMluE";} catch { };	// youtube
try {document.getElementById("W6L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+06+-+06+-+Functions/1_jb8cw8s1";} catch { };	// mediahopper
try {document.getElementById("W6L6S").href = "https://ids-s1-21.github.io/slides/week-06/w6-d06-functions/w6-d06-functions.html#1";} catch { };	// slides

// week 6 lecture 7
try {document.getElementById("W6L7YT").href = "https://youtu.be/x3UMny1fQhc";} catch { };	// youtube
try {document.getElementById("W6L7MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+06+-+07+-+Iteration/1_70vyo0z9";} catch { };	// mediahopper
try {document.getElementById("W6L7S").href = "https://ids-s1-21.github.io/slides/week-06/w6-d07-iteration/w6-d07-iteration.html#1";} catch { };	// slides

// week 7 lecture 1
try {document.getElementById("W7L1YT").href = "https://youtu.be/sfgv2rnrYSY";} catch { };	// youtube
try {document.getElementById("W7L1MH").href = "https://media.ed.ac.uk/media/t/1_lyu7gica";} catch { };	// mediahopper

// week 7 lecture 2
try {document.getElementById("W7L2YT").href = "https://youtu.be/C_-rTKfswUI";} catch { };	// youtube
try {document.getElementById("W7L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+07+-+02+-+Misrepresentation/1_xd5nfj5q";} catch { };	// mediahopper
try {document.getElementById("W7L2S").href = "https://ids-s1-21.github.io/slides/week-07/w7-d02-misrepresentation/w7-d02-misrepresentation.html#1";} catch { };	// slides

// week 7 lecture 3
try {document.getElementById("W7L3YT").href = "https://youtu.be/c4fvdoNbcSw";} catch { };	// youtube
try {document.getElementById("W7L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+07+-+03+-+Data+privacy/1_oaf4h6o8";} catch { };	// mediahopper
try {document.getElementById("W7L3S").href = "https://ids-s1-21.github.io/slides/week-07/w7-d03-privacy/w7-d03-privacy.html#1";} catch { };	// slides

// week 7 lecture 4
try {document.getElementById("W7L4YT").href = "https://youtu.be/E2eD72pwtps";} catch { };	// youtube
try {document.getElementById("W7L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+07+-+04+-+Algorithmic+bias/1_8548lq3e";} catch { };	// mediahopper
try {document.getElementById("W7L4S").href = "https://ids-s1-21.github.io/slides/week-07/w7-d04-algorithmic-bias/w7-d04-algorithmic-bias.html#1";} catch { };	// slides

// week 7 guest lecture 1
try {document.getElementById("W7GL1YT").href = "https://youtu.be/Low28hx4wyk";} catch { };	// youtube

// week 7 guest lecture 2
try {document.getElementById("W7GL2YT").href = "https://youtu.be/FXdYSQ6nu-M";} catch { };	// youtube

// week 7 guest lecture 3
try {document.getElementById("W7GL3YT").href = "https://youtu.be/UG_X_7g63rY";} catch { };	// youtube

// week 7 guest lecture 4
try {document.getElementById("W7GL4YT").href = "https://youtu.be/TQHs8SA1qpk";} catch { };	// youtube

// week 7 guest lecture 5
try {document.getElementById("W7GL5YT").href = "https://youtu.be/tNi_U1Bb1S0";} catch { };	// youtube

// week 7 guest lecture 6
try {document.getElementById("W7GL6YT").href = "https://youtu.be/5zxDwA99soA";} catch { };	// youtube

// week 8 lecture 1
try {document.getElementById("W8L1YT").href = "https://youtu.be/-cq7HrjvSnY";} catch { };	// youtube
try {document.getElementById("W8L1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+08+-+01+-+Keeping+up+with+IDS/1_4ucl54ps";} catch { };	// mediahopper

// week 8 lecture 2
try {document.getElementById("W8L2YT").href = "https://youtu.be/MWkkvDopBKc";} catch { };	// youtube
try {document.getElementById("W8L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+08+-+02+-+The+language+of+models/1_musctpuc";} catch { };	// mediahopper
try {document.getElementById("W8L2S").href = "https://ids-s1-21.github.io/slides/week-08/w8-d02-language-of-models/w8-d02-language-of-models.html#1";} catch { };	// slides

// week 8 lecture 3
try {document.getElementById("W8L3YT").href = "https://youtu.be/69U92Q3pwnA";} catch { };	// youtube
try {document.getElementById("W8L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+08+-+03+-+Fitting+and+interpreting+models/1_olqo29ao";} catch { };	// mediahopper
try {document.getElementById("W8L3S").href = "https://ids-s1-21.github.io/slides/week-08/w8-d03-fitting-interpreting-models/w8-d03-fitting-interpreting-models.html#1";} catch { };	// slides

// week 8 lecture 4
try {document.getElementById("W8L4YT").href = "https://youtu.be/j4MZ6ZdHnHg";} catch { };	// youtube
// try {document.getElementById("W8L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+08+-+04+-+Modelling+nonlinear+relationships/1_viszyhqn";} catch { };	// mediahopper
try {document.getElementById("W8L4S").href = "https://ids-s1-21.github.io/slides/week-08/w8-d04-modeling-nonlinear-relationships/w8-d04-modeling-nonlinear-relationships.html#1";} catch { };	// slides

// week 8 lecture 5
try {document.getElementById("W8L5YT").href = "https://youtu.be/mjkNabD4oi4";} catch { };	// youtube
// try {document.getElementById("W8L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+08+-+05+-+Models+with+multiple+predictors/1_r1y5eghu";} catch { };	// mediahopper
try {document.getElementById("W8L5S").href = "https://ids-s1-21.github.io/slides/week-08/w8-d05-model-multiple-predictors/w8-d05-model-multiple-predictors.html#1";} catch { };	// slides

// week 8 lecture 6
try {document.getElementById("W8L6YT").href = "https://youtu.be/nJAYRnLPb10";} catch { };	// youtube
// try {document.getElementById("W8L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+08+-+06+-+More+models+with+multiple+predictors/1_0pimjtro";} catch { };	// mediahopper
try {document.getElementById("W8L6S").href = "https://ids-s1-21.github.io/slides/week-08/w8-d06-more-model-multiple-predictors/w8-d06-more-model-multiple-predictors.html#1";} catch { };	// slides

// week 8 guest lecture 1
try {document.getElementById("W8GL1YT").href = "https://youtu.be/vGUNqq3jVLg";} catch { };	// youtube

// week 9 lecture 1
try {document.getElementById("W9L1YT").href = "https://youtu.be/zf6FkCUOfOs";} catch { };	// youtube
try {document.getElementById("W9L1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+09+-+01+-+Keeping+up+with+IDS/1_8jwr3aub";} catch { };	// mediahopper

// week 9 lecture 2
try {document.getElementById("W9L2YT").href = "https://youtu.be/AidXFYSYfJg";} catch { };	// youtube
try {document.getElementById("W9L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+09+-+02+-+Logistic+regression/1_sfftcg3u";} catch { };	// mediahopper
try {document.getElementById("W9L2S").href = "https://ids-s1-21.github.io/slides/week-09/w9-d02-logistic-reg/w9-d02-logistic-reg.html#1";} catch { };	// slides

// week 9 lecture 3
try {document.getElementById("W9L3YT").href = "https://youtu.be/Qd4lu_Lmwi0";} catch { };	// youtube
try {document.getElementById("W9L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+09+-+03+-+Prediction+and+overfitting/1_e6jlwqhw";} catch { };	// mediahopper
try {document.getElementById("W9L3S").href = "https://ids-s1-21.github.io/slides/week-09/w9-d03-prediction-overfitting/w9-d03-prediction-overfitting.html#1";} catch { };	// slides

// week 9 lecture 4
try {document.getElementById("W9L4YT").href = "https://youtu.be/wZt9ab4jBZ4";} catch { };	// youtube
try {document.getElementById("W9L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+09+-+04+-+Feature+engineering/1_jjba2iyl";} catch { };	// mediahopper
try {document.getElementById("W9L4S").href = "https://ids-s1-21.github.io/slides/week-09/w9-d04-feature-engineering/w9-d04-feature-engineering.html#1";} catch { };	// slides

// week 10 lecture 1
try {document.getElementById("W10L1YT").href = "https://youtu.be/Rh-imO8YGy4";} catch { };	// youtube
try {document.getElementById("W10L1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+10+-+01+-+Keeping+up+with+IDS/1_1l142zjp";} catch { };	// mediahopper

// week 10 lecture 2
try {document.getElementById("W10L2YT").href = "https://youtu.be/L1KfIISmUT4";} catch { };	// youtube
try {document.getElementById("W10L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+10+-+02+-+Cross+validation/1_9d1v5r6l";} catch { };	// mediahopper
try {document.getElementById("W10L2S").href = "https://ids-s1-21.github.io/slides/week-10/w10-d02-cross-validation/w10-d02-cross-validation.html#1";} catch { };	// slides

// week 10 lecture 3
try {document.getElementById("W10L3YT").href = "https://youtu.be/qsUYstdN4LQ";} catch { };	// youtube
try {document.getElementById("W10L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+10+-+03+-+AE+-+The+Office%2C+Part+1/1_ru9aczu5";} catch { };	// mediahopper

// week 10 lecture 4
try {document.getElementById("W10L4YT").href = "https://youtu.be/WstIr94Fdjc";} catch { };	// youtube
try {document.getElementById("W10L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+10+-+04+-+AE+-+The+Office%2C+Part+2/1_dwfr8cvr";} catch { };	// mediahopper

// week 10 lecture 5
try {document.getElementById("W10L5YT").href = "https://youtu.be/LYpKrtZmQtI";} catch { };	// youtube
try {document.getElementById("W10L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+10+-+05+-+Quantifying+uncertainty/1_hlzwmvtf";} catch { };	// mediahopper
try {document.getElementById("W10L5S").href = "https://ids-s1-21.github.io/slides/week-10/w10-d05-quantify-uncertainty/w10-d05-quantify-uncertainty.html#1";} catch { };	// slides

// week 10 lecture 6
try {document.getElementById("W10L6YT").href = "https://youtu.be/bdqpI3iVOso";} catch { };	// youtube
try {document.getElementById("W10L6MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+10+-+06+-+Bootstrapping/1_5rizp6s9";} catch { };	// mediahopper
try {document.getElementById("W10L6S").href = "https://ids-s1-21.github.io/slides/week-10/w10-d06-bootstrap/w10-d06-bootstrap.html#1";} catch { };	// slides

// week 11 lecture 1
try {document.getElementById("W11L1YT").href = "https://youtu.be/sCjLPOOcRwk";} catch { };	// youtube
try {document.getElementById("W11L1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+11+-+01+-+Keeping+up+with+IDS/1_8jmds118";} catch { };	// mediahopper

// week 10 lecture 2
try {document.getElementById("W11L2YT").href = "https://youtu.be/_YqEHZccujc";} catch { };	// youtube
try {document.getElementById("W11L2MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+11+-+02+-+Text+analysis/1_fde8volk";} catch { };	// mediahopper
try {document.getElementById("W11L2S").href = "https://ids-s1-21.github.io/slides/week-11/w11-d02-text-analysis/w11-d02-text-analysis.html#1";} catch { };	// slides

// week 10 lecture 3
try {document.getElementById("W11L3YT").href = "https://youtu.be/Q79feeFbsxM";} catch { };	// youtube
try {document.getElementById("W11L3MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+11+-+03+-+Comparing+texts/1_345gr2x6";} catch { };	// mediahopper
try {document.getElementById("W11L3S").href = "https://ids-s1-21.github.io/slides/week-11/w11-d03-comparing-texts/w11-d03-comparing-texts.html#1";} catch { };	// slides

// week 10 lecture 4
try {document.getElementById("W11L4YT").href = "https://youtu.be/gXBEOFWrxsk";} catch { };	// youtube
try {document.getElementById("W11L4MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+11+-+04+-+Interactive+web+apps/1_x5w3dqal";} catch { };	// mediahopper
try {document.getElementById("W11L4S").href = "https://ids-s1-21.github.io/slides/week-11/w11-d04-interactive-web-app/w11-d04-interactive-web-app.html#1";} catch { };	// slides

// week 10 lecture 5
try {document.getElementById("W11L5YT").href = "https://youtu.be/IP5skNjwo7A";} catch { };	// youtube
try {document.getElementById("W11L5MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+11+-+05+-+Machine+learning/1_iftzg29s";} catch { };	// mediahopper
try {document.getElementById("W11L5S").href = "https://ids-s1-21.github.io/slides/week-11/w11-d05-machine-learning/w11-d05-machine-learning.html#1";} catch { };	// slides

// week 10 lecture 6
try {document.getElementById("W11L6YT").href = "https://youtu.be/DBgJ3Dncbcg";} catch { };	// youtube
try {document.getElementById("W11L6MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+11+-+06+-+Wrapping+up+IDS%21/1_ss0f3t4v";} catch { };	// mediahopper


// END OF OLD YOUTUBE AND MEDIA HOPPER VIDEO LINKS
*/


/*
// Application Exercises -------(Mateial depreciated as of 2023/24)------------


try {document.getElementById("AE1a").href = "https://github.com/uoeIDS/Application_exercises/tree/main/AE1";} catch { };
try {document.getElementById("AE2").href = "https://github.com/uoeIDS/Application_exercises/tree/main/AE2";} catch { };
try {document.getElementById("AE3").href = "https://github.com/uoeIDS/Application_exercises/tree/main/AE3";} catch { };
try {document.getElementById("AE4a").href = "https://github.com/uoeIDS/Application_exercises/tree/main/AE4a";} catch { };
try {document.getElementById("AE4b").href = "https://github.com/uoeIDS/Application_exercises/tree/main/AE4b";} catch { };
try {document.getElementById("AE5").href = "https://github.com/uoeIDS/Application_exercises/tree/main/AE5";} catch { };
try {document.getElementById("AE6").href = "https://github.com/uoeIDS/Application_exercises/tree/main/AE6";} catch { };


//try {document.getElementById("AE1b").href = "https://github.com/ids-s1-21?q=ae-01b-covid&type=&language=&sort=";} catch { };
//try {document.getElementById("AE2").href = "https://github.com/ids-s1-21?q=ae-02-bechdel-rmarkdown&type=&language=&sort=";} catch { };
//try {document.getElementById("AE3").href = "https://github.com/ids-s1-21?q=ae-03-starwars-dataviz&type=&language=&sort=";} catch { };
//try {document.getElementById("AE4").href = "https://github.com/ids-s1-21?q=ae-04-hotels-datawrangling&type=&language=&sort=";} catch { };
//try {document.getElementById("AE5").href = "https://github.com/ids-s1-21?q=ae-05-hotels-datatypes&type=&language=&sort=";} catch { };
//try {document.getElementById("AE5_2").href = "https://github.com/ids-s1-21?q=ae-05-hotels-datatypes&type=&language=&sort=";} catch { };
//try {document.getElementById("AE5_3").href = "https://github.com/ids-s1-21?q=ae-05-hotels-datatypes&type=&language=&sort=";} catch { };
//try {document.getElementById("AE6").href = "https://github.com/ids-s1-21?q=ae-06-nobels-sales-dataimport&type=&language=&sort=";} catch { };
//try {document.getElementById("AE6_2").href = "https://github.com/ids-s1-21?q=ae-06-nobels-sales-dataimport&type=&language=&sort=";} catch { };
//try {document.getElementById("AE7").href = "https://github.com/ids-s1-21?q=ae-07-brexit-story-dataviz&type=&language=&sort=";} catch { };
//try {document.getElementById("AE7_2").href = "https://github.com/ids-s1-21?q=ae-07-brexit-story-dataviz&type=&language=&sort=";} catch { };
//try {document.getElementById("AE8").href = "https://github.com/ids-s1-21?q=ae-08-imdb-webscraping&type=&language=&sort=";} catch { };
//try {document.getElementById("AE9").href = "https://github.com/ids-s1-21?q=ae-09-feat-eng-cv&type=&language=&sort=";} catch { };

//END OF APPLICATION EXERCISES
*/


/*
// Peer Feedback -----(depreciated content as of 2022/23)-----------------------------------------------------------
try {document.getElementById('PE01').href = "https://forms.office.com/r/mbBhLLe6Q4";} catch { };
try {document.getElementById('PE02').href = "https://forms.office.com/r/8JkWHxWFdF";} catch { };
try {document.getElementById('PE03').href = "https://forms.office.com/r/9mgtQmW23w";} catch { };

//END OF PEER REEDBACK
*/



// Readings -----------------------------------------------------------------------------------------------


//--R4DS Online Book
try {document.getElementById("R4DS1").href = "https://r4ds.had.co.nz/introduction.html";} catch { };		         
try {document.getElementById("R4DS2").href = "https://r4ds.had.co.nz/explore-intro.html";} catch { };	           
try {document.getElementById("R4DS3").href = "https://r4ds.had.co.nz/data-visualisation.html";} catch { };		   
try {document.getElementById("R4DS4").href = "https://r4ds.had.co.nz/workflow-basics.html";} catch { };		       
try {document.getElementById("R4DS5").href = "https://r4ds.had.co.nz/transform.html";} catch { };		             
try {document.getElementById("R4DS6").href = "https://r4ds.had.co.nz/workflow-scripts.html";} catch { };		     
try {document.getElementById("R4DS7").href = "https://r4ds.had.co.nz/exploratory-data-analysis.html";} catch { };
try {document.getElementById("R4DS8").href = "https://r4ds.had.co.nz/workflow-projects.html";} catch { };		     
try {document.getElementById("R4DS9").href = "https://r4ds.had.co.nz/wrangle-intro.html";} catch { };		         
try {document.getElementById("R4DS10").href = "https://r4ds.had.co.nz/tibbles.html";} catch { };                 
try {document.getElementById("R4DS11").href = "https://r4ds.had.co.nz/data-import.html";} catch { };             
try {document.getElementById("R4DS12").href = "https://r4ds.had.co.nz/tidy-data.html";} catch { };		           
try {document.getElementById("R4DS13").href = "https://r4ds.had.co.nz/relational-data.html";} catch { };		     
try {document.getElementById("R4DS14").href = "https://r4ds.had.co.nz/strings.html";} catch { };		             
try {document.getElementById("R4DS15").href = "https://r4ds.had.co.nz/factors.html";} catch { };                 
try {document.getElementById("R4DS16").href = "https://r4ds.had.co.nz/dates-and-times.html";} catch { };         
try {document.getElementById("R4DS17").href = "https://r4ds.had.co.nz/program-intro.html";} catch { };		       
try {document.getElementById("R4DS18").href = "https://r4ds.had.co.nz/pipes.html";} catch { };		               
try {document.getElementById("R4DS19").href = "https://r4ds.had.co.nz/functions.html";} catch { };               
try {document.getElementById("R4DS20").href = "https://r4ds.had.co.nz/vectors.html";} catch { };		             
try {document.getElementById("R4DS21").href = "https://r4ds.had.co.nz/iteration.html";} catch { };               
try {document.getElementById("R4DS22").href = "https://r4ds.had.co.nz/model-intro.html";} catch { };		         
try {document.getElementById("R4DS23").href = "https://r4ds.had.co.nz/model-basics.html";} catch { };		         
try {document.getElementById("R4DS24").href = "https://r4ds.had.co.nz/model-building.html";} catch { };		       
try {document.getElementById("R4DS25").href = "https://r4ds.had.co.nz/many-models.html";} catch { };		         

//--IMS Online Book
try {document.getElementById("IMS1").href = "https://openintro-ims.netlify.app/data-hello.html";} catch { };		
try {document.getElementById("IMS2").href = "https://openintro-ims.netlify.app/data-design.html";} catch { };		
try {document.getElementById("IMS3").href = "https://openintro-ims.netlify.app/data-applications";} catch { };  
try {document.getElementById("IMS4").href = "https://openintro-ims.netlify.app/explore-categorical";} catch { };
try {document.getElementById("IMS5").href = "https://openintro-ims.netlify.app/explore-numerical";} catch { };  
try {document.getElementById("IMS6").href = "https://openintro-ims.netlify.app/explore-applications.html";} catch { };		
try {document.getElementById("IMS7").href = "https://openintro-ims.netlify.app/model-slr.html";} catch { };		
try {document.getElementById("IMS8").href = "https://openintro-ims.netlify.app/model-mlr.html";} catch { };		
try {document.getElementById("IMS9").href = "https://openintro-ims.netlify.app/model-logistic.html";} catch { };	
try {document.getElementById("IMS10").href = "https://openintro-ims.netlify.app/model-application";} catch { };  
try {document.getElementById("IMS11").href = "https://openintro-ims.netlify.app/foundations-randomization";} catch { }; 
try {document.getElementById("IMS12").href = "https://openintro-ims.netlify.app/foundations-bootstrapping.html";} catch { };  
try {document.getElementById("IMS24").href = "https://openintro-ims.netlify.app/inf-model-slr";} catch { };  
try {document.getElementById("IMS25").href = "https://openintro-ims.netlify.app/inf-model-mlr";} catch { };  
try {document.getElementById("IMS26").href = "https://openintro-ims.netlify.app/inf-model-logistic";} catch { };  
try {document.getElementById("IMS27").href = "https://openintro-ims.netlify.app/inf-model-applications";} catch { };  

// RSS Data Viz Guidance
try {document.getElementById("RSS_WhyDataViz").href = "https://royal-statistical-society.github.io/datavisguide/docs/why-visualise.html";} catch { };  


// Wk1 reading
try {document.getElementById("RGit").href = "https://happygitwithr.com/";} catch { };
try {document.getElementById("NatRepro").href = "https://www.nature.com/news/1-500-scientists-lift-the-lid-on-reproducibility-1.19970";} catch { };
try {document.getElementById("HTRR").href = "https://socviz.co/appendix.html#a-little-more-about-r";} catch { };		// How to read an R help page
try {document.getElementById("nhsr").href = "https://nhsrcommunity.com/blog/how-r-changed-me-as-an-analyst/";} catch { };


// Wk2
try {document.getElementById("tidydata").href = "http://www.jstatsoft.org/v59/i10/paper";} catch { };		// Jstatsoft paper
try {document.getElementById("tidy_main").href = "https://cran.r-project.org/web/packages/tidyr/vignettes/tidy-data.html";} catch { };


// Wk3
try {document.getElementById("YT_Computerphile_time").href = "https://www.youtube.com/watch?v=-5wpm-gesOY";} catch { };

// Wk4
try {document.getElementById("DV3").href = "https://socviz.co/03-ggplot-basics.html";} catch { };		// Data Visualisation: Chapter 3
try {document.getElementById("LayeredGG").href = "http://vita.had.co.nz/papers/layered-grammar.pdf";} catch { };
try {document.getElementById("YT_BBC_Joy").href = "https://www.youtube.com/watch?v=jbkSRLYSojo";} catch { };
try {document.getElementById("YT_TedEd_Missrepresentation").href = "https://www.youtube.com/watch?v=E91bGT9BjYk";} catch { };
//try {document.getElementById("COVIDvis").href = "https://informationisbeautiful.net/visualizations/covid-19-coronavirus-infographic-datapack/";} catch { };
//try {document.getElementById("COVIDsymptom").href = "https://pair-code.github.io/covid19_symptom_dataset/?date=2020-09-07&country=GB";} catch { };
//try {document.getElementById("wealth").href = "https://mkorostoff.github.io/1-pixel-wealth/";} catch { };
try {document.getElementById("Bootstrap-Record").href = "https://media.ed.ac.uk/media/1_5sktkoh9";} catch { };

// data viz, added in week 6 in 2025
try {document.getElementById("data2viz").href = "https://www.data-to-viz.com/";} catch { };
try {document.getElementById("RSdatavis").href = "https://royal-statistical-society.github.io/datavisguide/";} catch { };


//--ModernDive Online Book (week 4)
try {document.getElementById("MD7").href = "https://moderndive.com/7-sampling.html";} catch { };		
try {document.getElementById("MD8").href = "https://moderndive.com/8-confidence-intervals.html";} catch { };		
try {document.getElementById("ISM3").href = "https://bookdown.org/dereksonderegger/570/3-confidence-intervals-via-bootstrapping.html";} catch { };		
try {document.getElementById("StatQuest_bootstrap").href = "https://www.youtube.com/watch?v=Xz0x-8-cgaQ";} catch { };		

// Wk5
try {document.getElementById("TSG1").href = "https://style.tidyverse.org/files.html";} catch { };		// Tidyverse style
try {document.getElementById("YT_MinPhys_SimpsPara").href = "https://www.youtube.com/watch?v=ebEkn-BiW5k";} catch { };		

// Wk6
try {document.getElementById("MDSR8").href = "https://mdsr-book.github.io/mdsr2e/ch-ethics.html";} catch { };
try {document.getElementById("EthChal").href = "https://journals.sagepub.com/doi/pdf/10.1177/1747016116650720";} catch { };
try {document.getElementById("AUWB").href = "https://aaronsadventures.blogspot.com/2019/01/discussion-of-unfairness-in-machine.html";} catch { };

try {document.getElementById("W7GL1YT").href = "https://youtu.be/Low28hx4wyk";} catch { };	// youtube
try {document.getElementById("W7GL2YT").href = "https://youtu.be/FXdYSQ6nu-M";} catch { };	// youtube
try {document.getElementById("W7GL3YT").href = "https://youtu.be/UG_X_7g63rY";} catch { };	// youtube
try {document.getElementById("W7GL4YT").href = "https://youtu.be/TQHs8SA1qpk";} catch { };	// youtube
try {document.getElementById("W7GL5YT").href = "https://youtu.be/tNi_U1Bb1S0";} catch { };	// youtube
try {document.getElementById("W7GL6YT").href = "https://youtu.be/5zxDwA99soA";} catch { };	// youtube
try {document.getElementById("W7GL7YT").href = "http://www.youtube.com/watch?v=ebEkn-BiW5k";} catch { };	// youtube
try {document.getElementById("W7GL8YT").href = "https://www.youtube.com/watch?v=E_ME4P9fQbo";} catch { };	// youtube


// Wk7

// Wk8
try {document.getElementById("MD5").href = "https://moderndive.com/5-regression.html";} catch { };
try {document.getElementById("MD6").href = "https://moderndive.com/6-multiple-regression.html";} catch { };

// Wk9
try {document.getElementById("TMBaM").href = "https://www.tidymodels.org/start/models/";} catch { };		// TidyModels
try {document.getElementById("TMP").href = "https://www.tidymodels.org/start/recipes/";} catch { };		// TidyModels


// Wk10
try {document.getElementById("TMER").href = "https://www.tidymodels.org/start/resampling/";} catch { };		// TidyModels
try {document.getElementById("OPENINF").href = "https://openintro-ims.netlify.app/inf-model-slr";} catch { };		// OPenintro 

// Wk11
try {document.getElementById("MS1").href = "https://mastering-shiny.org/basic-app.html";} catch { };
try {document.getElementById("SMLTAR7").href = "https://smltar.com/mlclassification.html";} catch { };

/*
//try {document.getElementById("OpenSci").href = "https://ropensci.github.io/reproducibility-guide/sections/introduction/";} catch { };
//try {document.getElementById("intro2rgit").href = "https://intro2r.com/use-git.html";} catch { };		// intro2r: Chapter 9
//try {document.getElementById("selector").href = "https://rvest.tidyverse.org/articles/selectorgadget.html";} catch { };
//try {document.getElementById("TMwR1").href = "https://www.tidytextmining.com/tidytext.html";} catch { };
//try {document.getElementById("TMwR2").href = "https://www.tidytextmining.com/sentiment.html";} catch { };
//try {document.getElementById("TMwR3").href = "https://www.tidytextmining.com/tfidf.html";} catch { };
*/


/*
// Code-Along ---------(Depreciated content as of 2022/23) -----------------------------------------------
try {document.getElementById("CARepo").href = "https://ids-s1-21.github.io/code-along/";} catch { };
try {document.getElementById("CA1YT").href = "https://youtu.be/VPbOLhU1QY8";} catch { };
try {document.getElementById("CA1MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+01+-+Code-along/1_v5suq9a2";} catch { };
try {document.getElementById("CARmd").href = "https://github.com/ids-s1-21/code-along-01/blob/main/emmys.Rmd";} catch { };
try {document.getElementById("CA1Md").href = "https://github.com/ids-s1-21/code-along-01/blob/main/emmys.md";} catch { };
try {document.getElementById("CA2YT").href = "https://youtu.be/5StGy78P250";} catch { };
try {document.getElementById("CA2MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+02+-+Code-along/1_zy594e0c";} catch { };
try {document.getElementById("CA2Rmd").href = "https://github.com/ids-s1-21/code-along-02/blob/main/billboard.Rmd";} catch { };
try {document.getElementById("CA2Md").href = "https://github.com/ids-s1-21/code-along-02/blob/main/billboard.md";} catch { };
try {document.getElementById("CA3YT").href = "https://youtu.be/PU6TDtHeGVA";} catch { };
try {document.getElementById("CA3MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+03+-+Code+along/1_m4e783ff";} catch { };
try {document.getElementById("CA3Rmd").href = "https://github.com/ids-s1-21/code-along-03/blob/main/paralympics.Rmd";} catch { };
try {document.getElementById("CA3Md").href = "https://github.com/ids-s1-21/code-along-03/blob/main/paralympics.md";} catch { };
try {document.getElementById("CA4YT").href = "https://youtu.be/gnGQCxyhIAY";} catch { };
try {document.getElementById("CA4MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+04+-+Code+along/1_5e3fuxm9";} catch { };
try {document.getElementById("CA4Rmd").href = "https://github.com/ids-s1-21/code-along-04/blob/main/fisheries.Rmd";} catch { };
try {document.getElementById("CA4Md").href = "https://github.com/ids-s1-21/code-along-04/blob/main/fisheries.md";} catch { };
try {document.getElementById("CA5YT").href = "https://youtu.be/UXq1J9fS3eU";} catch { };
try {document.getElementById("CA5MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+05+-+Code+along/1_balgxm7o";} catch { };
try {document.getElementById("CA5Rmd").href = "https://github.com/ids-s1-21/code-along-05/blob/main/pumpkins.Rmd";} catch { };
try {document.getElementById("CA5Md").href = "https://github.com/ids-s1-21/code-along-05/blob/main/pumpkins.md";} catch { };
try {document.getElementById("CA6YT").href = "https://youtu.be/k7ZU8Np0kIA";} catch { };
try {document.getElementById("CA6MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+06+-+Code+along/1_48okwnc7";} catch { };
try {document.getElementById("CA6Rmd").href = "https://github.com/ids-s1-21/code-along-06/blob/main/wikipedia.Rmd";} catch { };
try {document.getElementById("CA6Md").href = "https://github.com/ids-s1-21/code-along-06/blob/main/wikipedia.md";} catch { };
try {document.getElementById("CA7YT").href = "https://youtu.be/ZQke97ewn8Q";} catch { };
try {document.getElementById("CA7MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+07+-+05+-+Code+along/1_kofaciz7";} catch { };
try {document.getElementById("CA8YT").href = "https://youtu.be/a7Iu8lvWvRU";} catch { };
try {document.getElementById("CA8MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+08+-+Code+along/1_xuksuu4p";} catch { };
try {document.getElementById("CA8Rmd").href = "https://github.com/ids-s1-21/code-along-08/blob/main/pubs.Rmd";} catch { };
try {document.getElementById("CA8Md").href = "https://github.com/ids-s1-21/code-along-08/blob/main/pubs.md";} catch { };
try {document.getElementById("CA9YT").href = "https://youtu.be/MYlD8SDXx1U";} catch { };
try {document.getElementById("CA9MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+09+-+Code+along/1_dh87j3zy";} catch { };
try {document.getElementById("CA9Rmd").href = "https://github.com/ids-s1-21/code-along-09/blob/main/pubs.Rmd";} catch { };
try {document.getElementById("CA9Md").href = "https://github.com/ids-s1-21/code-along-09/blob/main/pubs.md";} catch { };
try {document.getElementById("CA10YT").href = "https://youtu.be/r-vMCESDOTo";} catch { };
try {document.getElementById("CA10MH").href = "https://media.ed.ac.uk/media/IDS+2021+-+Week+10+-+Code+along/1_qfvq55oh";} catch { };
try {document.getElementById("CA10Rmd").href = "https://github.com/ids-s1-21/code-along-10/blob/main/pubs.Rmd";} catch { };
try {document.getElementById("CA10Md").href = "https://github.com/ids-s1-21/code-along-10/blob/main/pubs.md";} catch { };
try {document.getElementById("CA11YT").href = "https://youtu.be/pzsHSMoqQvw";} catch { };
try {document.getElementById("CA11MH").href = "https://media.ed.ac.uk/media/IDS+-+Week+10+-+Code+along/1_ti9g30zp";} catch { };
try {document.getElementById("CA11pdf").href = "https://github.com/mine-cetinkaya-rundel/design-deck/blob/master/design-slide-deck-nature.pdf";} catch { };

//END OF CODE-ALONG
*/


// R-Tutorials ---------------------------------------------------------------------------------------------------------------------------------------------
// 2023/4: CONTENT NEEDS REVIEWING!!!
try {document.getElementById("RT1").href = "https://rstudio.cloud/learn/primers/1.1";} catch { };
try {document.getElementById("RT2").href = "https://minecr.shinyapps.io/dsbox-01-edibnb/";} catch { };
try {document.getElementById("RT3").href = "https://minecr.shinyapps.io/dsbox-02-accidents/";} catch { };
try {document.getElementById("RT4").href = "https://rstudio.cloud/learn/primers/2";} catch { };
try {document.getElementById("RT5").href = "https://minecr.shinyapps.io/dsbox-03-collegemajors";} catch { };
try {document.getElementById("RT6").href = "https://minecr.shinyapps.io/dsbox-04-legosales/";} catch { };
try {document.getElementById("RT7").href = "https://minecr.shinyapps.io/dsbox-05-moneyinpolitics/";} catch { };
try {document.getElementById("RT8").href = "https://rstudio.cloud/learn/primers/6";} catch { };
try {document.getElementById("RT9").href = "https://rstudio.cloud/learn/primers/5";} catch { };
try {document.getElementById("RT10").href = "https://minecr.shinyapps.io/dsbox-06-dcbikeshare/";} catch { };
try {DateRestrictLink(document.getElementById("RT11"), "23 November 2022", "https://minecr.shinyapps.io/dsbox-07-exploregss/");} catch { };
try {DateRestrictLink(document.getElementById("RT12"), "23 November 2022", "https://minecr.shinyapps.io/dsbox-08-bootstrapgss/");} catch { };


// Datasets (Projects) -------------------------------------------------------------------

// 2023/4: CONTENT NEEDS REVIEWING!!!

// TidyTuesday
try {document.getElementById("TidyTuesday").href = "https://github.com/rfordatascience/tidytuesday";} catch { };
// NHS Scotland Open Data
try {document.getElementById("NHSSOD").href = "https://www.opendata.nhs.scot";} catch { };
// Edinburgh Open Data
try {document.getElementById("EDOD").href = "https://edinburghopendata.info/";} catch { };
// Open access to Scotland's official statistics
try {document.getElementById("SOS").href = "https://statistics.gov.scot/home";} catch { };
// Bikeshare data portal
try {document.getElementById("BSDP").href = "https://www.bikeshare.com/data/";} catch { };
// UK Gov Data
try {document.getElementById("UKGov").href = "https://data.gov.uk/";} catch { };
// Kaggle datasets
try {document.getElementById("KaggleData").href = "https://www.kaggle.com/datasets";} catch { };
// OpenIntro datasets
try {document.getElementById("OpenIntroData").href = "http://openintrostat.github.io/openintro/";} catch { };
// Awesome public datasets
try {document.getElementById("Awesome").href = "https://github.com/awesomedata/awesome-public-datasets";} catch { };
// Youth Risk Behavior Surveillance System (YRBSS)
try {document.getElementById("YRBSS").href = "https://chronicdata.cdc.gov/Youth-Risk-Behaviors/DASH-Youth-Risk-Behavior-Surveillance-System-YRBSS/q6p7-56au";} catch { };
// PRISM Data Archive Project
try {document.getElementById("PRISM").href = "https://www.icpsr.umich.edu/icpsrweb/content/ICPSR/fenway.html";} catch { };
// Harvard Dataverse
try {document.getElementById("HarvardData").href = "https://dataverse.harvard.edu/";} catch { };
// Organisation for Economic Co-operation and Development (OECD)
try {document.getElementById("OECD").href = "https://data.oecd.org/";} catch { };
// UCI  machine learning repository
try {document.getElementById("UCI").href = "https://archive.ics.uci.edu/ml/index.php";} catch { };


// Contacts ----------------------------------------------------------------------------


try {document.getElementById("MailOzan").href = "mailto:oevkaya@ed.ac.uk";} catch { };
try {document.getElementById("OzanWeb").href = "https://oevkaya.netlify.app/home";} catch { };

try {document.getElementById("MailCecilia").href = "mailto:cecilia.balocchi@ed.ac.uk";} catch { };
try {document.getElementById("CeciliaWeb").href = "https://cecilia-balocchi.owlstown.net/";} catch { };

try {document.getElementById("MailSimon").href = "mailto:simon.taylor@ed.ac.uk";} catch { };
try {document.getElementById("SimonWeb").href = "https://www.maths.ed.ac.uk/school-of-mathematics/people/a-z?person=748";} catch { };


try {document.getElementById("CourseSec").href = "mailto:f.c.reid@ed.ac.uk";} catch { };
try {document.getElementById("SLA2").href = "mailto:studentsupport@maths.ed.ac.uk";} catch { };

/* 
// -- OLD CONTACTS ---------
// PREVIOUS COURSE ORGANISERS/LECTURES
// try {document.getElementById("MailAmy").href = "mailto:amy.l.wilson@ed.ac.uk";} catch { };
// try {document.getElementById("AmyWeb").href = "https://www.maths.ed.ac.uk/school-of-mathematics/people/a-z?person=558";} catch { };// try {document.getElementById("DavidGitHub").href = "https://github.com/Eldave93";} catch { };
// try {document.getElementById("AlexGitHub").href = "https://github.com/AlexJHomer";} catch { };
// PREVIOUS STUDENT SUPPORT
// try {document.getElementById("SLA1").href = "mailto:Kat.Kiernan@ed.ac.uk";} catch { };
// try {document.getElementById("StudentSupportMail").href = "https://example.com";} catch { };
// PREVIOUS TUTORS
// try {document.getElementById("AlaaMail").href = "mailto:alaa.amri@ed.ac.uk";} catch { };
// try {document.getElementById("BruceMail").href = "mailto:bruce.worton@ed.ac.uk";} catch { };
// try {document.getElementById("JacobMail").href = "mailto:j.r.j.bradley@sms.ed.ac.uk";} catch { };
// try {document.getElementById("JinluMail").href = "mailto:jinlu.liu@ed.ac.uk";} catch { };
// try {document.getElementById("KarolinaMail").href = "mailto:k.benkova@ed.ac.uk";} catch { };
// try {document.getElementById("KevinMail").href = "mailto:ktsang2@exseed.ed.ac.uk";} catch { };
// try {document.getElementById("MaryMail").href = "mailto:mary.llewellyn@ed.ac.uk";} catch { };
// try {document.getElementById("MonserratMail").href = "mailto:s1553571@sms.ed.ac.uk";} catch { };
// try {document.getElementById("NicoleMail").href = "mailto:nicole.augustin@ed.ac.uk";} catch { };
// try {document.getElementById("PaulaMail").href = "mailto:paula.fermin@ed.ac.uk";} catch { };
// try {document.getElementById("RikiMail").href = "mailto:r.h.herliansyah@sms.ed.ac.uk";} catch { };
// try {document.getElementById("YikMail").href = "mailto:s1828050@ed.ac.uk";} catch { };
*/


// Other -----------------------------------------------------

try {document.getElementById('GitHub').href = "https://github.com/";} catch { };
try {document.getElementById('Zoom').href = "https://zoom.us/";} catch { }; 
try {document.getElementById('learn').href = "https://www.learn.ed.ac.uk/";} catch { };	

// HOME
try {document.getElementById('drps').href = "https://www.drps.ed.ac.uk/26-27/dpt/cxmath08077.htm";} catch { };	
try {document.getElementById('licence').href = "https://github.com/uoeIDS/IDS_website/blob/main/LICENSE.md";} catch { };
try {
	document.getElementById('announcements').href = "https://www.learn.ed.ac.uk/ultra/courses/_136348_1/announcements";
} catch { };	// link to annoucements page


// TROUBLESHOOT
try {document.getElementById('gituseradv').href = "https://happygitwithr.com/github-acct.html";} catch { };

// COMPONENTS
try {document.getElementById('timetable').href = "https://edadfed.ed.ac.uk/adfs/ls/?RedirectToIdentityProvider=https%3a%2f%2fidp.ed.ac.uk%2fshibboleth&username=&wa=wsignin1.0&wtrealm=urn%3afederation%3aMicrosoftOnline&wctx=wa%3Dwsignin1.0%26whr%3Dhttps:%252f%252fedadfed.ed.ac.uk%252fadfs%252fls%26wreply%3dhttps:%252f%252foutlook.com%252fowa%252f%253frealm%253ded.ac.uk%2526path%253d%252fcalendar%252fview%252fWorkWeek)";} catch { };
try {document.getElementById('timetableInfo').href = "https://edin.ac/student-timetables";} catch { };

// ASSESSMENT
try {document.getElementById('assessPol').href = "https://teaching.maths.ed.ac.uk/undergraduate/studies/assessment/rules";} catch { };

// GRADES
try {document.getElementById('UCMS').href = "https://edin.ac/common-marking-scheme";} catch { };
try {document.getElementById('assessReg').href = "https://edin.ac/assessment-regulations";} catch { };

// HELP
try {document.getElementById('IAD').href = "https://www.ed.ac.uk/institute-academic-development";} catch { };
try {document.getElementById('Advice').href = "https://www.eusa.ed.ac.uk/support_and_advice/the_advice_place/";} catch { };
try {document.getElementById('Disability').href = "https://disability-learning-support-service.ed.ac.uk/";} catch { };

// POLICIES
try {document.getElementById('misconduct').href = "https://teaching.maths.ed.ac.uk/content-to-be-reused/pgt-and-ug-reusable-content/academic-misconduct";} catch { }; 
try {document.getElementById("Gen-AI").href = "https://information-services.ed.ac.uk/computing/comms-and-collab/elm/guidance-for-working-with-generative-ai";} catch { };
try {document.getElementById('extensions').href = "https://teaching.maths.ed.ac.uk/undergraduate/support/extensions-exceptional-circumstances";} catch { }; 
try {document.getElementById('extensionsExplained').href = "https://registryservices.ed.ac.uk/exceptional-circumstances/coursework-extensions";} catch { };
try {document.getElementById('specialCircumstancesExplained').href = "https://registryservices.ed.ac.uk/exceptional-circumstances/exceptional-circumstances";} catch { }; 

// RESOURCES
// -- Reading
try {document.getElementById("R4DS").href = "https://r4ds.had.co.nz";} catch { };		// R4DS
try {document.getElementById("IMS").href = "https://openintro-ims.netlify.app/";} catch { };		// IMS
try {document.getElementById('advR').href = "https://adv-r.hadley.nz/";} catch { };
try {document.getElementById('TMwR').href = "https://www.tmwr.org/";} catch { };

// New added open source book for 26/27
try {document.getElementById('helloDS').href = "https://hellodata.science/";} catch { };



// -- Tools
try {document.getElementById('Rproject').href = "https://www.r-project.org/about.html";} catch { };
try {document.getElementById('RStudio').href = "https://www.rstudio.com/products/rstudio/#rstudio-desktop";} catch { };
try {document.getElementById('ids2022Git').href = "https://github.com/uoeIDS/";} catch { }; 
// try {document.getElementById('Piazza').href = "https://piazza.com/ed.ac.uk/fall2023/math0807720234ss1sem1";} catch { }; 
// try {document.getElementById('Piazza').href = "https://piazza.com/ed.ac.uk/winter2025/math0807720256ss1sem1";} catch { }; 
try {document.getElementById('EdStem').href = "https://edstem.org/eu/courses/3522/discussion";} catch { }; 

// -- Cheatsheets
try {document.getElementById("rstudioCS").href = "https://github.com/rstudio/cheatsheets/blob/main/rstudio-ide.pdf";} catch { };
try {document.getElementById("rmarkdownCS").href = "https://github.com/rstudio/cheatsheets/blob/main/rmarkdown-2.0.pdf";} catch { };
try {document.getElementById("Github").href = "https://rstudio.github.io/cheatsheets/git-github.pdf";} catch { };
try {document.getElementById("ggplot2CS").href = "https://github.com/rstudio/cheatsheets/blob/main/data-visualization-2.1.pdf";} catch { };
try {document.getElementById("dplyrCS").href = "https://github.com/rstudio/cheatsheets/blob/main/data-transformation.pdf";} catch { };

// New added cheatsheets for 26/27
try {document.getElementById("tidyrCS").href = "https://github.com/rstudio/cheatsheets/blob/main/tidyr.pdf";} catch { };

/*
//try {document.getElementById('learnids').href = "https://www.learn.ed.ac.uk/ultra/courses/_116960_1/outline";} catch { };	// link to the IDS course on learn
//try {document.getElementById('ids2020').href = "https://introds-2020.netlify.app/";} catch { };	// link to ids 2020 page
//try {document.getElementById('ids2019').href = "https://introds-2019.netlify.app/";} catch { };	// link to ids 2019 page

//try {document.getElementById('learnidsstack').href =  "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?course_id=_98726_1&content_id=_7254189_1&mode=Q";} catch { };	// link to the IDS course assessment page on learn
//try {document.getElementById('survey1').href = "https://forms.office.com/Pages/ResponsePage.aspx?id=sAafLmkWiUWHiRCgaTTcYdffF13VDSBAsmaFgj3BcYtUREVZQUVSWjY2UlZDTVdMWjM3NzI3VzVQUi4u";} catch { };	// link to the "Getting to know you survey"
//try {document.getElementById('UsefulLinks').href = "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_6018051_1&course_id=_87184_1&mode=reset";} catch { };
//try {document.getElementById('ids2021Git').href = "https://github.com/ids-s1-21/";} catch { }; 
// ids 2022 Git
//try {document.getElementById('Teams').href = "https://www.microsoft.com/en-gb/microsoft-teams/log-in";} catch { }; //Institute for Academic Development
//try {document.getElementById('GHSDP').href = "https://education.github.com/students";} catch { };
//try {document.getElementById('licence').href = "https://github.com/ids-s1-21/website/blob/main/LICENSE.md";} catch { };
//try {document.getElementById('FMS').href = "https://github.com/mine-cetinkaya-rundel/fm-speeches-covid19";} catch { };
*/


/* 
// Depreciated feedback forms
try {document.getElementById('feedbackW3').href = "https://forms.office.com/r/mSAw5ic3Vt";} catch { }; // week 3 course evaluation
try {document.getElementById('feedbackW5').href = "https://forms.office.com/r/6hB8MmAwjp";} catch { }; // week 5/6 course evaluation
*/

// - EDIT ------------------------------------------------------------------


function DateRestrictLink(object, AccessDate, URL){

  //object: The <a> element (obtained using unique ID) that we would like to assign href details.
  //AccessDate: string containing the date from which we would like the link to be active.
  //            I think style for specifying the date is flexible, but I've only tried "<dd> <month_text> <yyyy>" and it seems to work well!
  //URL: string contain the href information, can be an external website (eg "htps://google.com") or can reference another page in
  //     this website (eg "/error" or "/assessments"). See above for more examples!

  if( new Date() >= new Date(AccessDate) ){
    //Current date larger than access date, hence define href to make link available...
    object.href = URL;
  } else {
    //...otherwise do not specify href and set link text/contents to be grey
    const x = object.getElementsByTagName('span')
    if(x.length === 0){
      // link does not contain a <span>, eg just text. Need to create new span element, set color and copy contents.
      var newspan = document.createElement("SPAN");
      var contents = object.innerHTML;
      newspan.style = "color: silver";
      newspan.innerHTML = contents;
      object.innerHTML = "";
      object.appendChild(newspan);
    }else{
      //over-ride the color for all span elements (assume that all child elements for link are spans).
      for(let i = 0; i < x.length; i++){
        x[i].style = "color: silver";
      }
    }
  }
}

/*
try {DateRestrictLink(document.getElementById("test1"), "01 August 2022", "https://google.com");} catch { };
try {DateRestrictLink(document.getElementById("test2"), "01 August 2023", "https://google.com");} catch { };
try {DateRestrictLink(document.getElementById("test3"), "01 August 2022", "https://google.com");} catch { };
try {DateRestrictLink(document.getElementById("test4"), "01 August 2023", "https://google.com");} catch { };
try {DateRestrictLink(document.getElementById("test5"), "01 August 2022", "/error");} catch { };
try {DateRestrictLink(document.getElementById("test6"), "01 August 2022", "/error");} catch { };
try {DateRestrictLink(document.getElementById("test7"), "01 August 2023", "/error");} catch { };
try {DateRestrictLink(document.getElementById("test8"), "01 August 2023", "/error");} catch { };
*/

// Lectures link to learn ------------------------------------------
//Recording alternative -- NOTE: cannot have same link id used multiple times!!!
//try {document.getElementById("RecodingAlt").href = "https://www.learn.ed.ac.uk/ultra/courses/_98726_1/cl/outline";} catch { };

// week 1 lecture 01/02
try {DateRestrictLink(document.getElementById("lecture01"), "21 September 2026", "https://uoeids.github.io/slides/w01-L01/w01-L01.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL01"), "21 September 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w01-L01");} catch { };
//try {DateRestrictLink(document.getElementById("MHL01"), "20 September 2023", "https://echo360.org.uk/lesson/f1b5fda8-7a25-45ff-b60d-464f6776cdad/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture02"), "21 September 2026", "https://uoeids.github.io/slides/w01-L02/w01-L02.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL02"), "21 September 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w01-L02");} catch { };
//try {DateRestrictLink(document.getElementById("MHL02"), "22 September 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-09-22T10:00:00.000_2022-09-22T10:55:00.000/classroom#sortDirection=desc");} catch { };

// week 2 lecture 03/04
try {DateRestrictLink(document.getElementById("lecture03"), "28 September 2026", "https://uoeids.github.io/slides/w02-L03/w02-L03.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL03"), "28 September 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w02-L03");} catch { };
//try {DateRestrictLink(document.getElementById("MHL03"), "27 September 2023", "https://echo360.org.uk/lesson/11d4e729-ce16-4a21-b020-ba94939da9f2/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture04"), "28 September 2026", "https://uoeids.github.io/slides/w02-L04/w02-L04.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL04"), "28 September 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w02-L04");} catch { };
//try {DateRestrictLink(document.getElementById("MHL04"), "29 September 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-09-29T10:00:00.000_2022-09-29T10:55:00.000/classroom#sortDirection=desc");} catch { };

// week 3 lecture 05/06
try {DateRestrictLink(document.getElementById("lecture05"), "05 October 2026", "https://uoeids.github.io/slides/w03-L05/w03-L05.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL05"), "05 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w03-L05");} catch { };
//try {DateRestrictLink(document.getElementById("MHL05"), "04 October 2023", "https://echo360.org.uk/lesson/34dac17f-f84c-405a-9e03-58a17c943f42/classroom#sortDirection=desc");} catch { };

// try {DateRestrictLink(document.getElementById("MHL05extra"), "03 October 2022", "https://ed-ac-uk.zoom.us/rec/play/Dj4VTYqj9xYuzXowvhb8Rol34fKT1Wv6bwPKTW30_8UxHfaiXaXUzo_2O3NNNraiNwTb2r1t9BkJr6En.1XKMmUa-ACh3_Pyb");} catch { };

try {DateRestrictLink(document.getElementById("lecture06"), "05 October 2026", "https://uoeids.github.io/slides/w03-L06/w03-L06.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL06"), "05 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w03-L06");} catch { };
//try {DateRestrictLink(document.getElementById("MHL06"), "06 October 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-10-06T10:00:00.000_2022-10-06T10:55:00.000/classroom#sortDirection=desc");} catch { };
 try {DateRestrictLink(document.getElementById("lecture06-supp"), "05 October 2026", "https://uoeids.github.io/labs/lab-02/dplyr-joins.html");} catch { };

// week 4 lecture 07/08
try {DateRestrictLink(document.getElementById("lecture07"), "12 October 2026", "https://uoeids.github.io/slides/w04-L07/w04-L07.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL07"), "12 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w04-L07");} catch { };
//try {DateRestrictLink(document.getElementById("MHL07"), "11 October 2023", "https://echo360.org.uk/lesson/ae0e832a-1ae1-45de-bd5c-645a7f9a874d/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture08"), "12 October 2026", "https://uoeids.github.io/slides/w04-L08/w04-L08.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL08"), "12 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w04-L08");} catch { };
//try {DateRestrictLink(document.getElementById("MHL08"), "13 October 2023", "https://echo360.org.uk/lesson/02a4a49d-3c14-40eb-a737-f0c8b9620409/classroom#sortDirection=desc");} catch { };
// try {DateRestrictLink(document.getElementById("MHL08extra"), "13 October 2023", "https://ed-ac-uk.zoom.us/rec/play/8z7tvGas9rPb3zjlec2yySdB0lPuCxbTzI0vKWT3fI-LRjfvHjyemcBdk_toxMEYWNcqdL6PgC8mR656.OZmjFlaNW-7s5dhG");} catch { };



// week 5 lecture 09/10
try {DateRestrictLink(document.getElementById("lecture09"), "19 October 2026", "https://uoeids.github.io/slides/w05-L09/w05-L09.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL09"), "19 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w05-L09");} catch { };
//try {DateRestrictLink(document.getElementById("MHL09"), "18 October 2023", "https://echo360.org.uk/lesson/342afe84-fe8a-4af4-a55f-e879f1f1c688/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture10"), "19 October 2026", "https://uoeids.github.io/slides/w05-L10/w05-L10.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL10"), "19 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w05-L10");} catch { };
//try {DateRestrictLink(document.getElementById("MHL10"), "20 October 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-10-20T10:00:00.000_2022-10-20T10:55:00.000/classroom#sortDirection=desc");} catch { };

// week 6 lecture 11/12
try {DateRestrictLink(document.getElementById("lecture11"), "26 October 2026", "https://uoeids.github.io/slides/w06-L11/w06-L11.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL11"), "26 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w06-L11");} catch { };
//try {DateRestrictLink(document.getElementById("MHL11"), "25 October 2023", "https://echo360.org.uk/lesson/89a36110-6275-4f8a-84df-9f12708722a4/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture12"), "26 October 2026", "https://uoeids.github.io/slides/w06-L12/w06-L12.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL12"), "26 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w06-L12");} catch { };
//try {DateRestrictLink(document.getElementById("MHL12"), "27 October 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-10-27T10:00:00.000_2022-10-27T10:55:00.000/classroom#sortDirection=desc");} catch { };

// week 7 lecture 13/14
try {DateRestrictLink(document.getElementById("lecture13"), "01 November 2026", "https://uoeids.github.io/slides/w07-L13/w07-L13.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL13"), "01 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w07-L13");} catch { };
//try {DateRestrictLink(document.getElementById("MHL13"), "01 November 2023", "https://echo360.org.uk/lesson/295216c2-ea9d-4797-ad85-8c179fd4ad1d/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture14"), "01 November 2026", "https://uoeids.github.io/slides/w07-L14/w07-L14.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL14"), "01 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w07-L14");} catch { };
//try {DateRestrictLink(document.getElementById("MHL14"), "03 November 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-11-03T10:00:00.000_2022-11-03T10:55:00.000/classroom#sortDirection=desc");} catch { };


// week 8 lecture 15/16
try {DateRestrictLink(document.getElementById("lecture15"), "09 November 2026", "https://uoeids.github.io/slides/w08-L15/w08-L15.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL15"), "09 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w08-L15");} catch { };
//try {DateRestrictLink(document.getElementById("MHL15"), "08 November 2023", "https://echo360.org.uk/lesson/44bf503f-d28e-436e-a444-7c3f45569c30/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture16"), "09 November 2026", "https://uoeids.github.io/slides/w08-L16/w08-L16.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL16"), "09 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w08-L16");} catch { };
//try {DateRestrictLink(document.getElementById("MHL16"), "10 November 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-11-10T10:00:00.000_2022-11-10T10:55:00.000/classroom#sortDirection=desc");} catch { };

// week 9 lecture 17/18
try {DateRestrictLink(document.getElementById("lecture17"), "13 November 2026", "https://uoeids.github.io/slides/w09-L17/w09-L17.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL17"), "13 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w09-L17");} catch { };
//try {DateRestrictLink(document.getElementById("MHL17"), "15 November 2023", "https://echo360.org.uk/lesson/2950ead4-92e7-4c53-8668-47c12ed3a493/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture18"), "13 November 2026", "https://uoeids.github.io/slides/w09-L18/w09-L18.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL18"), "13 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w09-L18");} catch { };
//try {DateRestrictLink(document.getElementById("MHL18"), "17 November 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-11-17T10:00:00.000_2022-11-17T10:55:00.000/classroom#sortDirection=desc");} catch { };

// week 10 lecture 19/20
try {DateRestrictLink(document.getElementById("lecture19"), "22 November 2026", "https://uoeids.github.io/slides/w10-L19/w10-L19.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL19"), "22 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w10-L19");} catch { };
//try {DateRestrictLink(document.getElementById("MHL19"), "22 November 2023", "https://echo360.org.uk/lesson/25e320d4-0dd3-437a-b397-f878d5a26584/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture20"), "22 November 2026", "https://uoeids.github.io/slides/w10-L20/w10-L20.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL20"), "22 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w10-L20");} catch { };
//try {DateRestrictLink(document.getElementById("MHL20"), "24 November 2023", "https://echo360.org.uk/lesson/G_efe2d84a-4230-499d-9c17-c921a3e3494b_72dbeb50-863a-4fc5-8c6b-8f0be8a5ce6e_2022-11-24T10:00:00.000_2022-11-24T10:55:00.000/classroom#sortDirection=desc");} catch { };

// week 11 lecture 20/21
try {DateRestrictLink(document.getElementById("lecture21"), "30 November 2026", "https://uoeids.github.io/slides/w11-L21/w11-L21.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL21"), "30 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w11-L21");} catch { };
//try {DateRestrictLink(document.getElementById("MHL21"), "29 November 2023", "https://echo360.org.uk/lesson/6d262012-b0f7-4e4f-9d48-51a0ed3b1dc7/classroom#sortDirection=desc");} catch { };

try {DateRestrictLink(document.getElementById("lecture22"), "30 November 2026", "https://uoeids.github.io/slides/w11-L22/w11-L22.html");} catch { };
try {DateRestrictLink(document.getElementById("GHL22"), "30 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/slides/w11-L22");} catch { };
//try {DateRestrictLink(document.getElementById("MHL22"), "01 December 2023", "/error");} catch { };



//==OLD==
/*
// week 1 lecture 01
//try {DateRestrictLink(document.getElementById("lecture01-01"), "20 September 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 1 lecture 02
//try {DateRestrictLink(document.getElementById("lecture01-02"), "22 September 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 2 lecture 02
//try {DateRestrictLink(document.getElementById("lecture02"), "26 September 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 3 lecture 03
//try {DateRestrictLink(document.getElementById("lecture03"), "03 October 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 4 lecture 04
//try {DateRestrictLink(document.getElementById("lecture04"), "10 October 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 5 lecture 05
//try {DateRestrictLink(document.getElementById("lecture05"), "17 October 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 6 lecture 06
//try {DateRestrictLink(document.getElementById("lecture06"), "24 October 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 7 lecture 07
//try {DateRestrictLink(document.getElementById("lecture07"), "31 October 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 8 lecture 08
//try {DateRestrictLink(document.getElementById("lecture08"), "07 November 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 9 lecture 09
//try {DateRestrictLink(document.getElementById("lecture09"), "14 November 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 10 lecture 10
//try {DateRestrictLink(document.getElementById("lecture10"), "21 November 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
// week 11 lecture 11
//try {DateRestrictLink(document.getElementById("lecture11"), "28 November 2022", "https://www.learn.ed.ac.uk/webapps/blackboard/content/listContentEditable.jsp?content_id=_7254187_1&course_id=_98726_1&mode=reset");} catch { };
*/

// Quizzes -------(Depreciated: 2023/24) --------------------------------
/*
// week 1 quiz 01
try {DateRestrictLink(document.getElementById("OQ0"), "19 September 2022", "https://uoe-maths.shinyapps.io/IDS_Q00/");} catch { };
// week 2 quiz 02
try {DateRestrictLink(document.getElementById("OQ1"), "26 September 2022", "https://uoe-maths.shinyapps.io/IDS_Q01/");} catch { };
// week 3 quiz 03
try {DateRestrictLink(document.getElementById("OQ2"), "03 October 2022", "https://uoe-maths.shinyapps.io/IDS_Q02/");} catch { };
// week 4 quiz 04
try {DateRestrictLink(document.getElementById("OQ3"), "10 October 2022", "https://uoe-maths.shinyapps.io/IDS_Q03/");} catch { };
// week 5 quiz 05
try {DateRestrictLink(document.getElementById("OQ4"), "17 October 2022", "https://uoe-maths.shinyapps.io/IDS_Q04/");} catch { };
// week 6 quiz 06
try {DateRestrictLink(document.getElementById("OQ5"), "24 October 2022", "https://uoe-maths.shinyapps.io/IDS_Q05/");} catch { };
// week 7 quiz 07
try {DateRestrictLink(document.getElementById("OQ6"), "31 October 2022", "https://uoe-maths.shinyapps.io/IDS_Q06/");} catch { };
// week 8 quiz 08
try {DateRestrictLink(document.getElementById("OQ7"), "07 November 2022", "https://uoe-maths.shinyapps.io/IDS_Q07/");} catch { };
// week 9 quiz 09
try {DateRestrictLink(document.getElementById("OQ8"), "14 November 2022", "https://uoe-maths.shinyapps.io/IDS_Q08/");} catch { };
// week 10 quiz 10
try {DateRestrictLink(document.getElementById("OQ9"), "21 November 2022", "https://uoe-maths.shinyapps.io/IDS_Q09/");} catch { };
// week 11 quiz 11
try {DateRestrictLink(document.getElementById("OQ10"), "21 November 2022", "https://uoe-maths.shinyapps.io/IDS_Q10/");} catch { };
*/

// Homework ------------------------------------
// 2023 Homework 1 ///////////////////////////

// UPDATE THIS AREA FOR 26-27 based on source files
// week 4 hw 01
// try {DateRestrictLink(document.getElementById("HW1I"), "29 September 2025", "https://uoeids.github.io/homework/hw-01/hw-01.html");} catch { };
// try {DateRestrictLink(document.getElementById("HW1R"), "29 September 2025", "https://github.com/uoeIDS/hw-01-template");} catch { };
// try {DateRestrictLink(document.getElementById("HW1K"), "18 October 2025", "https://uoeIDS.github.io/homework/hw-01-key/hw-01-key.html");} catch { };
// try {DateRestrictLink(document.getElementById("HW1Kraw"), "18 October 2025", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/homework/hw-01-key");} catch { };

// 2026 Homework 2 ////////////////////////////
// week 5 hw 02
 try {DateRestrictLink(document.getElementById("HW2I"), "19 October 2026", "https://uoeids.github.io/homework/hw-02/hw-02.html");} catch { };
 try {DateRestrictLink(document.getElementById("HW2R"), "19 October 2026", "https://github.com/uoeIDS/hw-02-template");} catch { };
 try {DateRestrictLink(document.getElementById("HW2K"), "07 November 2026", "https://uoeIDS.github.io/homework/hw-02-key/hw-02-key.html");} catch { };
 try {DateRestrictLink(document.getElementById("HW2Kraw"), "07 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/homework/hw-02-key");} catch { };

// 2026 Homework 2 ////////////////////////////
// week 10 hw 03
 try {DateRestrictLink(document.getElementById("HW3I"), "09 November 2026", "https://uoeids.github.io/homework/hw-03/hw-03.html");} catch { };
 try {DateRestrictLink(document.getElementById("HW3R"), "09 November 2026","https://github.com/uoeIDS/hw-03-template");} catch { };
 try {DateRestrictLink(document.getElementById("HW3K"), "30 November 2026", "https://uoeIDS.github.io/homework/hw-03-key/hw-03-key.html");} catch { };
//https://uoeIDS.github.io/homework/hw-03-key/hw-03-key.html
 try {DateRestrictLink(document.getElementById("HW3Kraw"), "30 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/homework/hw-03-key");} catch { };
//https://github.com/uoeIDS/uoeIDS.github.io/tree/main/homework/hw-03-key



/* 
// week 10 hw 04
// try {DateRestrictLink(document.getElementById("HW4I"), "07 November 2021", "https://uoeids.github.io/homework/hw-04/hw-04.html");} catch { };
// try {DateRestrictLink(document.getElementById("HW4R"), "07 November 2021", "https://github.com/uoeIDS/hw-04-template");} catch { };
// try {DateRestrictLink(document.getElementById("HW4K"), "23 November 2021", "https://uoeIDS.github.io/homework/hw-04-key/hw-04-key.html");} catch { };
//https://uoeIDS.github.io/homework/hw-04-key/hw-04-key.html
// try {DateRestrictLink(document.getElementById("HW4Kraw"), "23 November 2021", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/homework/hw-04-key");} catch { };
//https://github.com/uoeIDS/uoeIDS.github.io/tree/main/homework/hw-04-key


//LAST LINKS TO HOMEWORKS
// HW 0
//try {document.getElementById("HW0I").href = "https://ids-s1-21.github.io/homework_instructions/hw-00/hw-00-pet-names.html";} catch { };
//try {document.getElementById("HW0R").href = "https://github.com/ids-s1-21?q=hw-00-pet-names&type=&language=&sort=";} catch { };
// HW 1
//try {document.getElementById("HW1I").href = "https://ids-s1-21.github.io/homework_instructions/hw-01/hw-01-edinburgh.html";} catch { };
//try {document.getElementById("HW1R").href = "https://github.com/ids-s1-21?q=hw-01-edinburgh&type=&language=&sort=";} catch { };
// HW 2 - Majors + legos
//try {document.getElementById("HW2I").href = "https://ids-s1-21.github.io/homework_instructions/hw-02/hw-02-majors-legos.html";} catch { };
//try {document.getElementById("HW2R").href = "https://github.com/ids-s1-21?q=hw-02-majors-legos&type=&language=&sort=";} catch { };
// HW 3 - Money in politics
//try {document.getElementById("HW3I").href = "https://ids-s1-21.github.io/homework_instructions/hw-03/hw-03-money-in-politics.html";} catch { };
//try {document.getElementById("HW3R").href = "https://github.com/ids-s1-21?q=hw-03-money-in-politics&type=&language=&sort=";} catch { };
// HW 4 - Potpourri
//try {document.getElementById("HW4I").href = "https://ids-s1-21.github.io/homework_instructions/hw-04/hw-04-potpourri.html";} catch { };
//try {document.getElementById("HW4R").href = "https://github.com/ids-s1-21?q=hw-04-potpourri&type=&language=&sort=";} catch { };
// HW 5 - Model and Review
//try {document.getElementById("HW5I").href = "https://ids-s1-21.github.io/homework_instructions/hw-05/hw-05-model-review.html";} catch { };
//try {document.getElementById("HW5R").href = "https://github.com/ids-s1-21?q=hw-05-model-review&type=&language=&sort=";} catch { };
*/


// Labs --------------------------------

// lab 0 - Hello IDS! WEEK 01
try {DateRestrictLink(document.getElementById("LAB0I"), "23 September 2026", "https://uoeids.github.io/labs/lab-00/lab-00.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB0R"), "23 September 2026", "https://github.com/uoeIDS/lab-00-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB0K"), "26 September 2026", "https://uoeIDS.github.io/labs/lab-00-key/lab-00-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB0Kraw"), "26 September 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-00-key");} catch { };

// lab 1 - Plastic Waste WEEK 02
try {DateRestrictLink(document.getElementById("LAB1I"), "30 September 2026", "https://uoeids.github.io/labs/lab-01/lab-01.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB1R"), "30 September 2026", "https://github.com/uoeIDS/lab-01-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB1K"), "03 October 2026", "https://uoeIDS.github.io/labs/lab-01-key/lab-01-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB1Kraw"), "03 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-01-key");} catch { };

// lab 2 - Take a sad plot and make it better WEEK 03
try {DateRestrictLink(document.getElementById("LAB2I"), "07 October 2026", "https://uoeids.github.io/labs/lab-02/lab-02.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB2R"), "07 October 2026", "https://github.com/uoeIDS/lab-02-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB2K"), "10 October 2026", "https://uoeIDS.github.io/labs/lab-02-key/lab-02-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB2Kraw"), "10 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-02-key");} catch { };

// lab 3 - Critical use of GEnAI - OLD: Nobel Laureates WEEK 04
try {DateRestrictLink(document.getElementById("LAB3I"), "15 October 2026", "https://uoeids.github.io/labs/lab-03/lab-03.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB3R"), "15 October 2026", "https://github.com/uoeIDS/lab-03-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB3K"), "17 October 2026", "https://uoeIDS.github.io/labs/lab-03-key/lab-03-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB3Kraw"), "17 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-03-key");} catch { };

// GenAI guidance share in lab-03 - 2026 2027 academic year 
try {DateRestrictLink(document.getElementById("LAB3I-GenAI"), "15 October 2026", "https://uoeids.github.io/labs/lab-GenAI/IDS-GenAI.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB3R-GenAI"), "15 October 2026", "https://github.com/uoeIDS/lab-03-template");} catch { };

// lab 4 - Project and data viz for WEEK 05
try {DateRestrictLink(document.getElementById("LAB4I"), "22 October 2026", "https://uoeids.github.io/labs/lab-04/lab-04.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB4R"), "22 October 2026", "https://github.com/uoeIDS/lab-04-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB4K"), "24 October 2026", "https://uoeIDS.github.io/labs/lab-04/lab-04-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB4Kraw"), "24 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/blob/main/labs/lab-04/lab-04-key.Rmd");} catch { };

// try {DateRestrictLink(document.getElementById("project_template_repo"), "22 October 2026", "https://github.com/uoeIDS/project_template");} catch { };

try {DateRestrictLink(document.getElementById("projectR_1"), "21 October 2026", "https://github.com/uoeIDS/project_template");} catch { };

try {DateRestrictLink(document.getElementById("projectEND"), "21 October 2026", "/assessments/project");} catch { };

// // lab 5 - week 6
// try {DateRestrictLink(document.getElementById("LAB5I"), "23 October 2025", "https://uoeids.github.io/labs/lab-05/lab-05.html");} catch { };
// try {DateRestrictLink(document.getElementById("LAB5R"), "23 October 2025", "https://github.com/uoeIDS/lab-05-template");} catch { };
// try {DateRestrictLink(document.getElementById("LAB5K"), "25 October 2025", "https://uoeIDS.github.io/labs/lab-05-key/lab-05-key.html");} catch { };
// try {DateRestrictLink(document.getElementById("LAB5Kraw"), "25 October 2025", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-05-key");} catch { };

// lab 5 - week 6 (2025)
// NOTE: i placed lab-05 material in lab-06 folders and repos
try {DateRestrictLink(document.getElementById("LAB5I"), "28 October 2026", "https://uoeids.github.io/labs/lab-06/lab-05.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB5R"), "28 October 2026", "https://github.com/uoeIDS/lab-06-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB5K"), "31 October 2026", "https://uoeIDS.github.io/labs/lab-06-key/lab-05-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB5Kraw"), "31 October 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-06-key");} catch { };


//Project links (need to re-add!!!) NEED TO UPDATE FOR 26-27
// try {DateRestrictLink(document.getElementById("project"), "16 October 2025", "https://uoeids.github.io/labs/lab-04/lab-04-projects.html");} catch { };

//try {DateRestrictLink(document.getElementById("projectR"), "16 October 2025", "https://github.com/uoeIDS/presentation-template");} catch { };

//try {DateRestrictLink(document.getElementById("project_1"), "22 October 2025", "https://uoeids.github.io/labs/lab-05/lab-05-proposal.html");} catch { };

//try {DateRestrictLink(document.getElementById("feedback_1"), "24 October 2025", "https://uoeids.github.io/labs/lab-05/9amworkshop.html");} catch { };

//try {DateRestrictLink(document.getElementById("feedback_2"), "24 October 2025", "https://uoeids.github.io/labs/lab-05/1030workshop.html");} catch { };

//try {DateRestrictLink(document.getElementById("feedback_3"), "24 October 2025", "https://uoeids.github.io/labs/lab-05/1400workshop.html");} catch { };

//try {DateRestrictLink(document.getElementById("feedback_4"), "24 October 2025", "https://uoeids.github.io/labs/lab-05/1530workshop.html");} catch { };


// try {DateRestrictLink(document.getElementById("project_template_repo"), "22 October 2026", "https://github.com/uoeIDS/project_template");} catch { };


// lab 6 - Conveying the right message through visualisation WEEK 07
try {DateRestrictLink(document.getElementById("LAB6I"), "05 October 2026", "https://uoeids.github.io/labs/lab-06/lab-06.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB6R"), "05 October 2026", "https://github.com/uoeIDS/lab-06-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB6K"), "07 November 2026", "https://uoeids.github.io/labs/lab-06-key/lab-06-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB6Kraw"), "07 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-06-key");} catch { };

// lab 7 - Course Evaluations WEEK 08
try {DateRestrictLink(document.getElementById("LAB7I"), "11 November 2026", "https://uoeids.github.io/labs/lab-07/lab-07.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB7R"), "11 November 2026", "https://github.com/uoeIDS/lab-07-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB7K"), "14 November 2026", "https://uoeids.github.io/labs/lab-07-key/lab-07-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB7Kraw"), "14 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-07-key");} catch { };

// lab 8 - Work on Projects WEEK 09
try {DateRestrictLink(document.getElementById("LAB8I"), "18 November 2026", "https://uoeids.github.io/labs/lab-08/lab-08.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB8R"), "18 November 2026", "https://github.com/uoeIDS/lab-08-template");} catch { };
try {DateRestrictLink(document.getElementById("LAB8K"), "21 November 2026", "https://uoeids.github.io/labs/lab-08-key/lab-08-key.html");} catch { };
try {DateRestrictLink(document.getElementById("LAB8Kraw"), "21 November 2026", "https://github.com/uoeIDS/uoeIDS.github.io/tree/main/labs/lab-08-key");} catch { };
//try {DateRestrictLink(document.getElementById("LAB7I"), "16 November 2023", "https://uoeids.github.io/labs/lab-08/lab-08.html");} catch { };

// lab 9 - Make Progress on Projects WEEK 10
try {DateRestrictLink(document.getElementById("LAB9Proj"), "24 November 2026", "https://uoeids.github.io/labs/lab-09/lab-09.html");} catch { };

// lab 9 & 10 - Project weeks
try {DateRestrictLink(document.getElementById("projectEND"), "30 November 2026", "/assessments.en/project");} catch { };
// try {document.getElementById('projectEND').href = "/assessments/project";} catch { };



/*
//LAST LINK TO LABS ELIMINATE WHEN ADECUATE
// lab 0 - Hello IDS!
//try {document.getElementById("LAB0I").href = "https://ids-s1-21.github.io/lab_instructions/lab-00/lab-00-hello-ids.html";} catch { };
//try {document.getElementById("LAB0R").href = "https://github.com/ids-s1-21?q=lab-00-hello-ids&type=&language=&sort=";} catch { };
// lab 1 - Plastic Waste
//try {document.getElementById("LAB1I").href = "https://ids-s1-21.github.io/lab_instructions/lab-01/lab-01-plastic-waste.html";} catch { };
//try {document.getElementById("LAB1R").href = "https://github.com/ids-s1-21?q=lab-01-plastic-waste&type=&language=&sort=";} catch { };
// lab 2 - Take a sad plot and make it better
//try {document.getElementById("LAB2I").href = "https://ids-s1-21.github.io/lab_instructions/lab-02/lab-02-sad-plot.html";} catch { };
//try {document.getElementById("LAB2R").href = "https://github.com/ids-s1-21?q=lab-02-sad-plot&type=&language=&sort=";} catch { };
// lab 3 - Nobel Laureates
//try {document.getElementById("LAB3I").href = "https://ids-s1-21.github.io/lab_instructions/lab-03/lab-03-nobel-laureates.html";} catch { };
//try {document.getElementById("LAB3R").href = "https://github.com/ids-s1-21?q=lab-03-nobel-laureates&type=&language=&sort=";} catch { };
// lab 4 - UoE Art Collection
//try {document.getElementById("LAB4I").href = "https://ids-s1-21.github.io/lab_instructions/lab-04/lab-04-uoe-art.html";} catch { };
//try {document.getElementById("LAB4R").href = "https://github.com/ids-s1-21?q=lab-04-uoe-art&type=&language=&sort=";} catch { };
// lab 5 - Conveying the right message through visualisation
//try {document.getElementById("LAB5I").href = "https://ids-s1-21.github.io/lab_instructions/lab-05/lab-05-better-viz.html";} catch { };
//try {document.getElementById("LAB5R").href = "https://github.com/ids-s1-21?q=lab-05-better-viz&type=&language=&sort=";} catch { };
// lab 6 - Course Evaluations
//try {document.getElementById("LAB6I").href = "https://ids-s1-21.github.io/lab_instructions/lab-06/lab-06-modelling-course-evals.html";} catch { };
//try {document.getElementById("LAB6R").href = "https://github.com/ids-s1-21?q=lab-06-modelling-course-evals&type=&language=&sort=";} catch { };
// lab 7 - Work on Projects
//try {document.getElementById("LAB7I").href = "https://ids-s1-21.github.io/lab_instructions/lab-07/lab-07-work-on-projects.html";} catch { };
// lab 8 - Make Progress on Projects
//try {document.getElementById("LAB8I").href = "https://ids-s1-21.github.io/lab_instructions/lab-08/lab-08-work-on-projects.html";} catch { };
// Project
//try {document.getElementById('project').href = "/assessments/project";} catch { };
//try {document.getElementById("projectR").href = "https://github.com/ids-s1-21?q=project&type=&language=&sort=";} catch { };
//try {document.getElementById('project_1').href = "/assessments/project";} catch { };
//try {document.getElementById("projectR_1").href = "https://github.com/ids-s1-21?q=project&type=&language=&sort=";} catch { };
*/

// Complete ----  -------------------------
console.log('Links Added');

// import React, { useState, useRef } from 'react';
// import PropTypes from 'prop-types';
// import { Grommet, Box, RangeSelector, Stack, Text } from 'grommet-v2';
// import { CodeSandbox, Grommet as GrommetIcon, Menu as MenuIcon } from 'grommet-icons';


// // 7 Arrays
// // 1. years,
// // 2. obalance,
// // 3. cbalance,
// // 4. amount,
// // 5. interest,
// // ............Options
// // 6. loan ,
// // 7. withdraw,
// const propTypes = {
//     about_data: PropTypes.string.isRequired,
// };

// const defaultProps = {
//     about_data: '',
// };

// export default function FD_Calc() {
//     const [values, setValues] = React.useState([3, 7]);
//     render() {
//     return (
//       <Stack>
//         <Box direction="row" justify="between">
//           {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(value => (
//             <Box key={value} pad="small" border={false}>
//               <Text style={{ fontFamily: 'monospace' }}>
//                 {value}
//               </Text>
//             </Box>
//           ))}
//         </Box>
//         <RangeSelector
//           direction="horizontal"
//           invert={false}
//           min={0}
//           max={9}
//           size="full"
//           round="small"
//           values={["0","1"]}
//           onChange={values => setValues(values)}
//         />
//       </Stack>
//     );
//   }
// }

// FD_Calc.propTypes = propTypes;
// FD_Calc.defaultProps = defaultProps;
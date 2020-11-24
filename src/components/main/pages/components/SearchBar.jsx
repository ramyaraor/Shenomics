import React from 'react';
import countries from './Countries';
import { Box } from 'grommet-v2';
import { Redirect } from 'react-router-dom';

export default class AutoCompletedText extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            suggestions: [],
            text: '',
            redirection: 'false',
        }
    }

    onTextChange = (e) => {
        const value = e.target.value;
        let suggestions = [];
        if (value.length > 0) {
            const regex = new RegExp(`^${value}`, 'i');
            suggestions = countries.sort().filter(v => regex.test(v));
            console.log("regex {}", regex);
            console.log("suggestions {}", suggestions);
            console.log("suggestions.length {}", suggestions.length);

        }
        // this.setState(() => ({
        //     suggestions,
        //     text: value
        // }))
        // console.log("text {} in state", this.state.text);
        // console.log("sugsestions  {} in state", this.state.suggestions);

        this.setState({ suggestions, text: value }, () => {
            console.log("text {} in state", this.state.text);
            console.log("sugsestions  {} in state", this.state.suggestions);
        });
    }

    selectedText(value, Boolean) {
        // this.setState(() => ({
        //     text: value,
        //     suggestions: [],
        // }))
        // console.log("text {} in state selectedText", this.state.text);
        // console.log("sugsestions  {} in state selectedText", this.state.suggestions);
        // console.log("i have been called ")
        // const redirection = false;
        this.setState({ suggestions: [], text: value, redirection: Boolean }, () => {
            console.log("text {} in state", this.state.text);
            console.log("suggestions  {} in state", this.state.suggestions);
            console.log("Boolean {}", this.state.redirection);
        });
        //   if ( suggestions !== null || text !== null )
        //   {

        //   }
    }

    renderSuggestions = () => {
        let { suggestions } = this.state;
        if (suggestions.length === 0) {
            return null;
        }
        return (
            <ul >
                {
                    suggestions.map((item, index) => (<li key={index} onClick={() => this.selectedText(item, true)}>{item}</li>))
                }
            </ul>
        );
    }

    render() {
        const { text, suggestions } = this.state;
        return (
            <Box align="center">
                <div id="notebooks">
                    <h2>Auto Completed</h2>
                    <input id="query" type="text" onChange={this.onTextChange} value={text} />
                    {this.renderSuggestions()}
                    <span>Suggestions: {suggestions.length}</span>
                    {this.state.redirection === true &&
                        <Redirect to={{
                            pathname: '/results',
                            // state: { results: this.state.results }
                        }} />
                    }
                </div>
            </Box>
        );
    }

}